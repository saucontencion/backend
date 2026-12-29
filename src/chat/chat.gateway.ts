import { Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UsersService } from 'src/users/users.service';

type ChatUser = {
  sub: string;
  userId: number;
  name: string;
  role: string;
};

type Participants = {
  caller?: string;
  reciver?: string;
};

// Signaling de chat/video: solo acepta sockets con JWT firmado por el BFF
// ({ sub } opaco). Nest resuelve el usuario por authSub; nunca confía en
// socket.id enviados por el cliente para identificar al emisor.
@WebSocketGateway({
  path: '/socket.io',
  cors: { origin: true, credentials: true },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(ChatGateway.name);
  private readonly onlineUsers = new Map<string, ChatUser>();

  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
  ) {}

  async handleConnection(socket: Socket) {
    try {
      const token = socket.handshake.auth?.token;
      if (typeof token !== 'string' || !token) {
        throw new Error('token ausente');
      }
      const payload = await this.jwtService.verifyAsync<{ sub?: string }>(token);
      if (!payload.sub) {
        throw new Error('token sin sub');
      }
      const user = await this.usersService.findByAuthSub(payload.sub);
      if (!user) {
        throw new Error('usuario no vinculado');
      }

      const chatUser: ChatUser = {
        sub: user.authSub,
        userId: user.id,
        name: user.name,
        role: user.role,
      };
      socket.data.user = chatUser;
      this.onlineUsers.set(socket.id, chatUser);

      // Room por sub: permite dirigirse al usuario sin exponer su sub.
      await socket.join(`user:${chatUser.sub}`);

      this.broadcastOnlineUsers();
    } catch (error) {
      this.logger.warn(
        `socket rechazado (${socket.id}): ${error instanceof Error ? error.message : 'auth inválida'}`,
      );
      socket.disconnect(true);
    }
  }

  handleDisconnect(socket: Socket) {
    this.onlineUsers.delete(socket.id);
    if (socket.data?.user) {
      this.broadcastOnlineUsers();
    }
  }

  // Compatibilidad con el cliente actual: el servidor decide la lista real,
  // ignora los datos del cliente y solo responde a sockets autenticados.
  @SubscribeMessage('addNewUser')
  onAddNewUser(@ConnectedSocket() socket: Socket) {
    if (!this.isAuthenticated(socket)) return;
    socket.emit('getUsers', this.listOnlineUsers());
  }

  @SubscribeMessage('call')
  onCall(
    @ConnectedSocket() socket: Socket,
    @MessageBody() participants: Participants,
  ) {
    if (!this.isAuthenticated(socket)) return;
    if (!participants || participants.caller !== socket.id) return;
    const receiver = this.getAuthenticatedSocket(participants.reciver);
    if (!receiver || receiver.id === socket.id) return;

    this.server
      .to(receiver.id)
      .emit('incommingCall', {
        caller: socket.id,
        reciver: receiver.id,
        name: socket.data.user.name,
      });
  }

  @SubscribeMessage('answerCall')
  onAnswerCall(
    @ConnectedSocket() socket: Socket,
    @MessageBody() payload: { participants?: Participants } & Record<string, unknown>,
  ) {
    if (!this.isAuthenticated(socket)) return;
    const participants = payload?.participants;
    if (!participants || participants.reciver !== socket.id) return;
    const caller = this.getAuthenticatedSocket(participants.caller);
    if (!caller || caller.id === socket.id) return;

    this.server
      .to(caller.id)
      .emit('answerCall', { ...payload, participants });
  }

  @SubscribeMessage('hangup')
  onHangup(
    @ConnectedSocket() socket: Socket,
    @MessageBody() payload: { participants?: Participants } | Participants,
  ) {
    if (!this.isAuthenticated(socket)) return;
    const participants =
      (payload as { participants?: Participants })?.participants ??
      (payload as Participants);
    if (!participants) return;

    const isCaller = participants.caller === socket.id;
    const isReceiver = participants.reciver === socket.id;
    if (!isCaller && !isReceiver) return;

    const targetId = isCaller ? participants.reciver : participants.caller;
    const target = this.getAuthenticatedSocket(targetId);
    if (!target || target.id === socket.id) return;

    this.server.to(target.id).emit('hangup', { participants });
  }

  @SubscribeMessage('webrtcSignal')
  onWebrtcSignal(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    data: { sdp: unknown; ongoingCall?: { participants?: Participants } },
  ) {
    if (!this.isAuthenticated(socket)) return;
    const participants = data?.ongoingCall?.participants;
    if (!participants) return;

    const isCaller = participants.caller === socket.id;
    const isReceiver = participants.reciver === socket.id;
    if (!isCaller && !isReceiver) return;

    const targetId = isCaller ? participants.reciver : participants.caller;
    const target = this.getAuthenticatedSocket(targetId);
    if (!target || target.id === socket.id) return;

    this.server.to(target.id).emit('webrtcSignal', data);
  }

  private isAuthenticated(socket: Socket): boolean {
    return Boolean(socket.data?.user) && this.onlineUsers.has(socket.id);
  }

  private getAuthenticatedSocket(socketId?: string): Socket | undefined {
    if (!socketId || !this.onlineUsers.has(socketId)) return undefined;
    const socket = this.server.sockets.sockets.get(socketId);
    return socket?.data?.user ? socket : undefined;
  }

  private listOnlineUsers() {
    // Un usuario puede tener varios sockets (pestañas/reconexiones): se
    // expone una sola entrada por sub, usando su conexión más reciente.
    const bySub = new Map<string, { socketId: string; name: string }>();
    for (const [socketId, user] of this.onlineUsers) {
      bySub.set(user.sub, { socketId, name: user.name });
    }
    return Array.from(bySub.values());
  }

  private broadcastOnlineUsers() {
    this.server.emit('getUsers', this.listOnlineUsers());
  }
}
