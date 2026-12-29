import { ChatGateway } from './chat.gateway';

type FakeSocket = {
  id: string;
  data: Record<string, any>;
  handshake: { auth: { token?: string } };
  join: jest.Mock;
  emit: jest.Mock;
  disconnect: jest.Mock;
};

describe('ChatGateway', () => {
  const users: Record<string, { id: number; authSub: string; name: string; role: string }> = {
    sub1: { id: 1, authSub: 'sub1', name: 'Uno', role: 'user' },
    sub2: { id: 2, authSub: 'sub2', name: 'Dos', role: 'user' },
    sub3: { id: 3, authSub: 'sub3', name: 'Tres', role: 'user' },
  };
  // Autorización por defecto: 1 <-> 2; 3 aislado.
  const authorized: Record<number, number[]> = { 1: [2], 2: [1], 3: [] };

  let gateway: ChatGateway;
  let sockets: Map<string, FakeSocket>;
  let toEmit: jest.Mock;
  let serverEmit: jest.Mock;
  let jwtVerify: jest.Mock;
  let findByAuthSub: jest.Mock;
  let arePeersAuthorized: jest.Mock;
  let listAuthorizedPeerIds: jest.Mock;

  const makeSocket = (id: string, token?: string): FakeSocket => ({
    id,
    data: {},
    handshake: { auth: { token } },
    join: jest.fn().mockResolvedValue(undefined),
    emit: jest.fn(),
    disconnect: jest.fn(),
  });

  const flush = () => new Promise((resolve) => setImmediate(resolve));

  const connect = async (socket: FakeSocket, sub: string) => {
    sockets.set(socket.id, socket);
    await gateway.handleConnection(socket as any);
    await flush();
    return socket;
  };

  beforeEach(() => {
    sockets = new Map();
    toEmit = jest.fn();
    serverEmit = jest.fn();
    jwtVerify = jest.fn(async (token: string) => ({ sub: token }));
    findByAuthSub = jest.fn(async (sub: string) => users[sub] ?? null);
    arePeersAuthorized = jest.fn(async (a: number, b: number) =>
      (authorized[a] ?? []).includes(b),
    );
    listAuthorizedPeerIds = jest.fn(
      async (userId: number) => new Set(authorized[userId] ?? []),
    );

    gateway = new ChatGateway(
      { verifyAsync: jwtVerify } as any,
      { findByAuthSub } as any,
      { arePeersAuthorized, listAuthorizedPeerIds } as any,
    );
    gateway.server = {
      sockets: { sockets },
      to: jest.fn((_id: string) => ({ emit: toEmit })),
      emit: serverEmit,
    } as any;
  });

  describe('handleConnection', () => {
    it('rechaza sockets sin token o con usuario no vinculado', async () => {
      const noToken = makeSocket('s1');
      sockets.set(noToken.id, noToken);
      await gateway.handleConnection(noToken as any);
      expect(noToken.disconnect).toHaveBeenCalledWith(true);

      const unknown = makeSocket('s2', 'desconocido');
      sockets.set(unknown.id, unknown);
      await gateway.handleConnection(unknown as any);
      expect(unknown.disconnect).toHaveBeenCalledWith(true);
    });

    it('autentica, guarda el usuario, entra a su room y difunde presencia', async () => {
      const s1 = await connect(makeSocket('s1', 'sub1'), 'sub1');

      expect(s1.data.user).toMatchObject({ userId: 1, sub: 'sub1', name: 'Uno' });
      expect(s1.join).toHaveBeenCalledWith('user:sub1');
      expect(s1.disconnect).not.toHaveBeenCalled();
    });

    it('no difunde getUsers de forma global', async () => {
      await connect(makeSocket('s1', 'sub1'), 'sub1');
      expect(serverEmit).not.toHaveBeenCalled();
    });
  });

  describe('presencia acotada por consentimiento', () => {
    it('solo expone pares autorizados, excluye al propio usuario y deduplica por sub', async () => {
      const s1 = await connect(makeSocket('s1', 'sub1'), 'sub1');
      const s2 = await connect(makeSocket('s2', 'sub2'), 'sub2');
      await connect(makeSocket('s2b', 'sub2'), 'sub2');
      const s3 = await connect(makeSocket('s3', 'sub3'), 'sub3');

      s1.emit.mockClear();
      s2.emit.mockClear();
      s3.emit.mockClear();

      await gateway.onAddNewUser(s1 as any);
      expect(s1.emit).toHaveBeenCalledWith('getUsers', [
        { socketId: 's2b', name: 'Dos' },
      ]);

      s3.emit.mockClear();
      await gateway.onAddNewUser(s3 as any);
      expect(s3.emit).toHaveBeenCalledWith('getUsers', []);
    });

    it('ignora addNewUser de sockets no autenticados', async () => {
      const fake = makeSocket('x', 'sub1');
      await gateway.onAddNewUser(fake as any);
      expect(fake.emit).not.toHaveBeenCalled();
    });

    it('al desconectar vuelve a difundir la lista actualizada', async () => {
      const s1 = await connect(makeSocket('s1', 'sub1'), 'sub1');
      const s2 = await connect(makeSocket('s2', 'sub2'), 'sub2');
      s1.emit.mockClear();

      gateway.handleDisconnect(s2 as any);
      await flush();

      expect(s1.emit).toHaveBeenCalledWith('getUsers', []);
    });
  });

  describe('señalización', () => {
    it('call exige que el caller sea el propio socket y que los pares estén autorizados', async () => {
      const s1 = await connect(makeSocket('s1', 'sub1'), 'sub1');
      const s2 = await connect(makeSocket('s2', 'sub2'), 'sub2');

      // Suplantación de caller
      await gateway.onCall(s2 as any, { caller: 's1', reciver: 's2' });
      expect(toEmit).not.toHaveBeenCalled();

      // Par no autorizado (1 -> 3)
      const s3 = await connect(makeSocket('s3', 'sub3'), 'sub3');
      await gateway.onCall(s3 as any, { caller: 's3', reciver: 's1' });
      expect(toEmit).not.toHaveBeenCalled();

      // Par autorizado (2 -> 1)
      s1.emit.mockClear();
      await gateway.onCall(s2 as any, { caller: 's2', reciver: 's1' });
      expect(toEmit).toHaveBeenCalledWith('incommingCall', {
        caller: 's2',
        reciver: 's1',
        name: 'Dos',
      });
    });

    it('answerCall, hangup y webrtcSignal reenvían solo entre participantes autorizados', async () => {
      await connect(makeSocket('s1', 'sub1'), 'sub1');
      const s2 = await connect(makeSocket('s2', 'sub2'), 'sub2');

      await gateway.onAnswerCall(s2 as any, {
        participants: { caller: 's1', reciver: 's2' },
      });
      expect(toEmit).toHaveBeenCalledWith('answerCall', {
        participants: { caller: 's1', reciver: 's2' },
      });

      toEmit.mockClear();
      await gateway.onHangup(s2 as any, {
        participants: { caller: 's1', reciver: 's2' },
      });
      expect(toEmit).toHaveBeenCalledWith('hangup', {
        participants: { caller: 's1', reciver: 's2' },
      });

      toEmit.mockClear();
      const signal = { sdp: '{"type":"offer"}', ongoingCall: { participants: { caller: 's1', reciver: 's2' } } };
      await gateway.onWebrtcSignal(s2 as any, signal);
      expect(toEmit).toHaveBeenCalledWith('webrtcSignal', signal);
    });

    it('rechaza señalización de un socket ajeno a la llamada o de pares no autorizados', async () => {
      const s1 = await connect(makeSocket('s1', 'sub1'), 'sub1');
      const s3 = await connect(makeSocket('s3', 'sub3'), 'sub3');

      await gateway.onHangup(s3 as any, {
        participants: { caller: 's1', reciver: 's2' },
      });
      await gateway.onWebrtcSignal(s3 as any, {
        sdp: 'x',
        ongoingCall: { participants: { caller: 's1', reciver: 's2' } },
      });
      expect(toEmit).not.toHaveBeenCalled();

      // 1 y 3 existen pero no tienen consentimiento
      await gateway.onHangup(s1 as any, {
        participants: { caller: 's1', reciver: 's3' },
      });
      await gateway.onWebrtcSignal(s1 as any, {
        sdp: 'x',
        ongoingCall: { participants: { caller: 's1', reciver: 's3' } },
      });
      expect(toEmit).not.toHaveBeenCalled();
    });
  });
});
