import type { Algorithm } from 'jsonwebtoken';

// Contrato con el BFF de Next: JWT corto HS256 firmado con JWT_SECRET.
export const USER_TOKEN_ISSUER = 'frontend-bff';
export const USER_TOKEN_AUDIENCE = 'nestjs-api';
export const USER_TOKEN_ALGORITHMS: Algorithm[] = ['HS256'];
