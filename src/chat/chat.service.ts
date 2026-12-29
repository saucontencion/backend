import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

const CHAT_SCOPE = 'chat';

@Injectable()
export class ChatService {
  constructor(private readonly prisma: PrismaService) {}

  async listDirectory(userId: number) {
    return this.prisma.user.findMany({
      where: { id: { not: userId }, deletedAt: null },
      select: { id: true, name: true, role: true },
      orderBy: { name: 'asc' },
    });
  }

  async listContacts(userId: number) {
    return this.prisma.contact.findMany({
      where: { userId },
      include: { contact: { select: { id: true, name: true, role: true } } },
      orderBy: { createdAt: 'asc' },
    });
  }

  async addContact(userId: number, contactId: number) {
    if (userId === contactId) {
      throw new BadRequestException('no te podes agregar a vos mismo');
    }
    const target = await this.prisma.user.findFirst({
      where: { id: contactId, deletedAt: null },
      select: { id: true },
    });
    if (!target) throw new NotFoundException('contacto inexistente');

    return this.prisma.contact.upsert({
      where: { userId_contactId: { userId, contactId } },
      create: { userId, contactId },
      update: {},
    });
  }

  async setBlocked(userId: number, contactId: number, blocked: boolean) {
    const existing = await this.prisma.contact.findUnique({
      where: { userId_contactId: { userId, contactId } },
    });
    if (!existing) throw new NotFoundException('contacto inexistente');

    return this.prisma.contact.update({
      where: { id: existing.id },
      data: { blockedAt: blocked ? new Date() : null },
    });
  }

  async listConsents(userId: number) {
    return this.prisma.consent.findMany({
      where: { userId, scope: CHAT_SCOPE },
      include: { peer: { select: { id: true, name: true } } },
      orderBy: { createdAt: 'asc' },
    });
  }

  async setConsent(userId: number, peerId: number, granted: boolean) {
    if (userId === peerId) {
      throw new BadRequestException('no te podes consentir a vos mismo');
    }
    const peer = await this.prisma.user.findFirst({
      where: { id: peerId, deletedAt: null },
      select: { id: true },
    });
    if (!peer) throw new NotFoundException('usuario inexistente');

    const now = new Date();
    return this.prisma.consent.upsert({
      where: {
        userId_peerId_scope: { userId, peerId, scope: CHAT_SCOPE },
      },
      create: {
        userId,
        peerId,
        scope: CHAT_SCOPE,
        grantedAt: granted ? now : null,
        revokedAt: granted ? null : now,
      },
      update: granted
        ? { grantedAt: now, revokedAt: null }
        : { grantedAt: null, revokedAt: now },
    });
  }

  // Un par está autorizado solo si ambos dieron consentimiento activo y
  // ninguno bloqueó al otro. Se usa para presencia y relay de señalización.
  async arePeersAuthorized(userId: number, peerId: number): Promise<boolean> {
    if (userId === peerId) return false;

    const [block, consents] = await Promise.all([
      this.prisma.contact.findFirst({
        where: {
          OR: [
            { userId, contactId: peerId },
            { userId: peerId, contactId: userId },
          ],
          blockedAt: { not: null },
        },
        select: { id: true },
      }),
      this.prisma.consent.count({
        where: {
          scope: CHAT_SCOPE,
          grantedAt: { not: null },
          revokedAt: null,
          OR: [
            { userId, peerId },
            { userId: peerId, peerId: userId },
          ],
        },
      }),
    ]);

    return !block && consents === 2;
  }

  async listAuthorizedPeerIds(userId: number): Promise<Set<number>> {
    const [blocks, consents] = await Promise.all([
      this.prisma.contact.findMany({
        where: {
          OR: [
            { userId, contactId: { not: userId } },
            { contactId: userId, userId: { not: userId } },
          ],
          blockedAt: { not: null },
        },
        select: { userId: true, contactId: true },
      }),
      this.prisma.consent.findMany({
        where: {
          scope: CHAT_SCOPE,
          grantedAt: { not: null },
          revokedAt: null,
          OR: [{ userId }, { peerId: userId }],
        },
        select: { userId: true, peerId: true },
      }),
    ]);

    const blocked = new Set<number>();
    for (const b of blocks) {
      blocked.add(b.userId === userId ? b.contactId : b.userId);
    }

    const grantedBy = new Set<number>();
    const grantedTo = new Set<number>();
    for (const c of consents) {
      if (c.userId === userId) grantedBy.add(c.peerId);
      if (c.peerId === userId) grantedTo.add(c.userId);
    }

    const authorized = new Set<number>();
    for (const peerId of grantedBy) {
      if (
        peerId !== userId &&
        grantedTo.has(peerId) &&
        !blocked.has(peerId)
      ) {
        authorized.add(peerId);
      }
    }
    return authorized;
  }
}
