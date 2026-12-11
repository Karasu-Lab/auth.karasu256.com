import { z } from 'zod';
import { getEnvironment } from '@/lib/environment';

const clientConfigEnvSchema = z.object({
  AUTH_API_URL: z.url(),
  AUTH_URL: z.url().optional(),
  ACCOUNTS_URL: z.url().optional(),
  APP_URL: z.url().optional(),
  APP_ENV: z.string().optional(),
  TURNSTILE_SITE_KEY: z.string().optional(),
});

const trustedOriginsSchema = z.array(z.url());

function parseTrustedOrigins(value: string | undefined): string[] {
  if (!value) return [];
  try {
    const result = trustedOriginsSchema.safeParse(JSON.parse(value));
    return result.success ? result.data : [];
  } catch {
    return [];
  }
}

export interface ClientConfig {
  authApiUrl: string;
  authUrl?: string;
  accountsUrl?: string;
  appUrl?: string;
  appEnv?: string;
  turnstileSiteKey: string;
  trustedOrigins: string[];
}

export function getClientConfig(): ClientConfig {
  const env = clientConfigEnvSchema.parse(process.env);
  return {
    appEnv: env.APP_ENV,
    authApiUrl: env.AUTH_API_URL,
    authUrl: env.AUTH_URL,
    accountsUrl: env.ACCOUNTS_URL,
    appUrl: env.APP_URL,
    turnstileSiteKey: getEnvironment(env.APP_ENV) === 'production' ? (env.TURNSTILE_SITE_KEY ?? '') : '',
    trustedOrigins: parseTrustedOrigins(process.env.TRUSTED_ORIGINS),
  };
}
