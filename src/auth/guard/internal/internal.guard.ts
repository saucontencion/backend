import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import {
  createPublicKey,
  verify as cryptoVerify,
  type KeyObject,
} from "crypto";
import { Request } from "express";
import { INTERNAL_SCOPE_KEY } from "../../decorators/internal-scope.decorator";

const INTERNAL_ISSUER = "bff";
const INTERNAL_AUDIENCE = "internal-api";
const INTERNAL_SUBJECT = "bff";
const INTERNAL_ALGORITHM = "EdDSA";
const CLOCK_TOLERANCE_SECONDS = 5;
const MAX_TOKEN_TTL_SECONDS = 60;
const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/;

type InternalTokenHeader = {
  alg?: unknown;
  kid?: unknown;
};

type InternalTokenPayload = {
  iss?: unknown;
  aud?: unknown;
  sub?: unknown;
  scope?: unknown;
  iat?: unknown;
  exp?: unknown;
};

@Injectable()
export class InternalGuard implements CanActivate {
  private cachedKeys: { raw: string; keys: Map<string, KeyObject> } | null =
    null;

  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractToken(request);
    const requiredScope = this.reflector.getAllAndOverride<string>(
      INTERNAL_SCOPE_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!token || !requiredScope) {
      throw new UnauthorizedException("Invalid internal token");
    }

    const parts = token.split(".");
    if (
      parts.length !== 3 ||
      parts.some((part) => !BASE64URL_PATTERN.test(part))
    ) {
      throw new UnauthorizedException("Invalid internal token");
    }

    const [encodedHeader, encodedPayload, encodedSignature] = parts;
    const header = this.decodeJson<InternalTokenHeader>(encodedHeader);
    if (
      header?.alg !== INTERNAL_ALGORITHM ||
      typeof header.kid !== "string" ||
      !header.kid
    ) {
      throw new UnauthorizedException("Invalid internal token");
    }

    const publicKey = this.getPublicKey(header.kid);
    if (!publicKey) {
      throw new UnauthorizedException("Invalid internal token");
    }

    let signatureValid = false;
    try {
      signatureValid = cryptoVerify(
        null,
        Buffer.from(`${encodedHeader}.${encodedPayload}`),
        publicKey,
        Buffer.from(encodedSignature, "base64url"),
      );
    } catch {
      signatureValid = false;
    }
    if (!signatureValid) {
      throw new UnauthorizedException("Invalid internal token");
    }

    const payload = this.decodeJson<InternalTokenPayload>(encodedPayload);
    if (!this.isValidPayload(payload, requiredScope)) {
      throw new UnauthorizedException("Invalid internal token");
    }

    return true;
  }

  private extractToken(request: Request): string | null {
    const header = request.headers.authorization;
    const [type, token] = header?.split(" ") ?? [];
    return type === "Bearer" && token ? token : null;
  }

  private decodeJson<T>(encoded: string): T | null {
    try {
      const parsed = JSON.parse(
        Buffer.from(encoded, "base64url").toString("utf8"),
      );
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as T)
        : null;
    } catch {
      return null;
    }
  }

  private isValidPayload(
    payload: InternalTokenPayload | null,
    requiredScope: string,
  ): boolean {
    if (!payload) {
      return false;
    }

    const nowSeconds = Math.floor(Date.now() / 1000);
    const { iss, aud, sub, scope, iat, exp } = payload;

    if (
      iss !== INTERNAL_ISSUER ||
      aud !== INTERNAL_AUDIENCE ||
      sub !== INTERNAL_SUBJECT ||
      scope !== requiredScope
    ) {
      return false;
    }

    if (
      typeof iat !== "number" ||
      typeof exp !== "number" ||
      !Number.isFinite(iat) ||
      !Number.isFinite(exp)
    ) {
      return false;
    }

    if (
      iat > nowSeconds + CLOCK_TOLERANCE_SECONDS ||
      exp <= nowSeconds - CLOCK_TOLERANCE_SECONDS ||
      exp <= iat ||
      exp - iat > MAX_TOKEN_TTL_SECONDS
    ) {
      return false;
    }

    return true;
  }

  private getPublicKey(kid: string): KeyObject | null {
    const raw = process.env.INTERNAL_JWT_PUBLIC_KEYS;
    if (!raw) {
      return null;
    }

    if (this.cachedKeys?.raw !== raw) {
      const keys = new Map<string, KeyObject>();
      try {
        const parsed: unknown = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          for (const [keyId, encoded] of Object.entries(parsed)) {
            if (typeof encoded !== "string" || !encoded) {
              continue;
            }
            try {
              keys.set(
                keyId,
                createPublicKey({
                  key: Buffer.from(encoded, "base64"),
                  format: "der",
                  type: "spki",
                }),
              );
            } catch {
              // Ignora claves mal formadas sin tumbar el guard.
            }
          }
        }
      } catch {
        // JSON inválido: se comporta como sin claves configuradas.
      }
      this.cachedKeys = { raw, keys };
    }

    return this.cachedKeys.keys.get(kid) ?? null;
  }
}
