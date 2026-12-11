'use client';

import { getEnvironment, type Environment } from '@/lib/environment';
import { useSdk } from '@/lib/auth/client';

export function useEnvironment(): Environment {
  return getEnvironment(useSdk().config.appEnv);
}
