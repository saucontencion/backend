import { SetMetadata } from '@nestjs/common';

export const INTERNAL_SCOPE_KEY = 'internal_scope';

export const InternalScope = (scope: string) =>
  SetMetadata(INTERNAL_SCOPE_KEY, scope);
