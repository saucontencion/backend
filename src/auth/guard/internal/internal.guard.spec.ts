import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import {
  createHmac,
  generateKeyPairSync,
  sign as cryptoSign,
  type KeyObject,
} from 'crypto';
import { InternalGuard } from './internal.guard';
import { INTERNAL_SCOPE_KEY } from '../../decorators/internal-scope.decorator';

describe('InternalGuard', () => {
  const { publicKey, privateKey } = generateKeyPairSync('ed25519');
  const publicPem = publicKey
    .export({ type: 'spki', format: 'pem' })
    .toString();
  const publicSpkiDer = publicKey
    .export({ type: 'spki', format: 'der' })
    .toString('base64');

  const reflector = new Reflector();
  const originalEnv = process.env.INTERNAL_JWT_PUBLIC_KEYS;

  const encode = (value: unknown) =>
    Buffer.from(JSON.stringify(value)).toString('base64url');

  const signToken = (
    overrides: {
      header?: Record<string, unknown>;
      payload?: Record<string, unknown>;
      key?: KeyObject;
      iat?: number;
      ttl?: number;
    } = {},
  ) => {
    const iat = overrides.iat ?? Math.floor(Date.now() / 1000);
    const ttl = overrides.ttl ?? 30;
    const header = {
      alg: 'EdDSA',
      typ: 'JWT',
      kid: 'k1',
      ...overrides.header,
    };
    const payload = {
      iss: 'bff',
      aud: 'internal-api',
      sub: 'bff',
      scope: 'auth:sync',
      iat,
      exp: iat + ttl,
      ...overrides.payload,
    };
    const signingInput = `${encode(header)}.${encode(payload)}`;
    const signature = cryptoSign(
      null,
      Buffer.from(signingInput),
      overrides.key ?? privateKey,
    ).toString('base64url');
    return `${signingInput}.${signature}`;
  };

  const makeContext = (authorization?: string): ExecutionContext => {
    const handler = () => undefined;
    Reflect.defineMetadata(INTERNAL_SCOPE_KEY, 'auth:sync', handler);
    return {
      switchToHttp: () => ({
        getRequest: () => ({
          headers: authorization ? { authorization } : {},
        }),
      }),
      getHandler: () => handler,
      getClass: () => class {},
    } as unknown as ExecutionContext;
  };

  let guard: InternalGuard;

  beforeEach(() => {
    process.env.INTERNAL_JWT_PUBLIC_KEYS = JSON.stringify({
      k1: publicSpkiDer,
    });
    guard = new InternalGuard(reflector);
  });

  afterAll(() => {
    if (originalEnv === undefined) {
      delete process.env.INTERNAL_JWT_PUBLIC_KEYS;
    } else {
      process.env.INTERNAL_JWT_PUBLIC_KEYS = originalEnv;
    }
  });

  it('acepta un token interno válido', () => {
    const token = signToken();
    expect(
      guard.canActivate(makeContext(`Bearer ${token}`)),
    ).toBe(true);
  });

  it('rechaza requests sin Authorization o con esquema distinto', () => {
    expect(() => guard.canActivate(makeContext())).toThrow(
      UnauthorizedException,
    );
    const token = signToken();
    expect(() =>
      guard.canActivate(makeContext(`Basic ${token}`)),
    ).toThrow(UnauthorizedException);
  });

  it('rechaza tokens expirados o con vida mayor al máximo', () => {
    expect(() =>
      guard.canActivate(makeContext(`Bearer ${signToken({ ttl: -10 })}`)),
    ).toThrow(UnauthorizedException);
    expect(() =>
      guard.canActivate(makeContext(`Bearer ${signToken({ ttl: 120 })}`)),
    ).toThrow(UnauthorizedException);
  });

  it('rechaza claims incorrectos', () => {
    const tokens = [
      signToken({ payload: { scope: 'otro:scope' } }),
      signToken({ payload: { sub: 'otro' } }),
      signToken({ payload: { iss: 'otro' } }),
      signToken({ payload: { aud: 'otra' } }),
      signToken({ header: { kid: 'desconocido' } }),
    ];
    for (const token of tokens) {
      expect(() =>
        guard.canActivate(makeContext(`Bearer ${token}`)),
      ).toThrow(UnauthorizedException);
    }
  });

  it('rechaza firmas inválidas y algoritmos no permitidos', () => {
    const { privateKey: otherKey } = generateKeyPairSync('ed25519');
    expect(() =>
      guard.canActivate(
        makeContext(`Bearer ${signToken({ key: otherKey })}`),
      ),
    ).toThrow(UnauthorizedException);

    const header = encode({ alg: 'HS256', typ: 'JWT', kid: 'k1' });
    const payload = encode({
      iss: 'bff',
      aud: 'internal-api',
      sub: 'bff',
      scope: 'auth:sync',
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 30,
    });
    const input = `${header}.${payload}`;
    const hsSignature = createHmac('sha256', publicPem)
      .update(input)
      .digest('base64url');
    expect(() =>
      guard.canActivate(makeContext(`Bearer ${input}.${hsSignature}`)),
    ).toThrow(UnauthorizedException);

    const noneToken = `${encode({ alg: 'none', typ: 'JWT', kid: 'k1' })}.${payload}.`;
    expect(() =>
      guard.canActivate(makeContext(`Bearer ${noneToken}`)),
    ).toThrow(UnauthorizedException);
  });

  it('rechaza si no hay claves públicas configuradas', () => {
    delete process.env.INTERNAL_JWT_PUBLIC_KEYS;
    expect(() =>
      guard.canActivate(makeContext(`Bearer ${signToken()}`)),
    ).toThrow(UnauthorizedException);
  });
});
