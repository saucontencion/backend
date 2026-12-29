import { ChatService } from './chat.service';

describe('ChatService autorización de pares', () => {
  const prisma = {
    user: { findMany: jest.fn() },
    contact: { findMany: jest.fn(), findFirst: jest.fn() },
    consent: { findMany: jest.fn(), count: jest.fn() },
  } as any;
  const service = new ChatService(prisma);

  beforeEach(() => jest.clearAllMocks());

  it('lista el directorio de usuarios activos excluyendo al propio usuario', async () => {
    prisma.user.findMany.mockResolvedValue([
      { id: 2, name: 'Dos', role: 'user' },
    ]);

    await expect(service.listDirectory(1)).resolves.toEqual([
      { id: 2, name: 'Dos', role: 'user' },
    ]);
    expect(prisma.user.findMany).toHaveBeenCalledWith({
      where: { id: { not: 1 }, deletedAt: null },
      select: { id: true, name: true, role: true },
      orderBy: { name: 'asc' },
    });
  });

  it('autoriza solo pares con consentimiento mutuo y sin bloqueo', async () => {
    prisma.contact.findMany.mockResolvedValue([
      { userId: 3, contactId: 1 },
    ]);
    prisma.consent.findMany.mockResolvedValue([
      { userId: 1, peerId: 2 },
      { userId: 2, peerId: 1 },
      { userId: 1, peerId: 3 },
      { userId: 3, peerId: 1 },
    ]);

    const peers = await service.listAuthorizedPeerIds(1);

    expect(Array.from(peers)).toEqual([2]);
  });

  it('arePeersAuthorized exige ambos consentimientos activos y ausencia de bloqueo', async () => {
    prisma.contact.findFirst.mockResolvedValue(null);
    prisma.consent.count.mockResolvedValue(2);
    await expect(service.arePeersAuthorized(1, 2)).resolves.toBe(true);

    prisma.consent.count.mockResolvedValue(1);
    await expect(service.arePeersAuthorized(1, 2)).resolves.toBe(false);

    prisma.consent.count.mockResolvedValue(2);
    prisma.contact.findFirst.mockResolvedValue({ id: 9 });
    await expect(service.arePeersAuthorized(1, 2)).resolves.toBe(false);
  });

  it('no autoriza consigo mismo', async () => {
    await expect(service.arePeersAuthorized(1, 1)).resolves.toBe(false);
  });
});
