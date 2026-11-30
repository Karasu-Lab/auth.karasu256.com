'use server';

import { parseSetCookieHeader, toCookieOptions } from 'better-auth/cookies';
import { cookies } from 'next/headers';
import { getClientConfig } from '@/lib/auth/client-config';

export async function signOutOnServer(): Promise<void> {
  const store = await cookies();
  const { authApiUrl } = getClientConfig();
  const cookieHeader = store
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join('; ');

  const res = await fetch(`${authApiUrl}/api/auth/sign-out`, {
    method: 'POST',
    headers: { cookie: cookieHeader },
  });

  for (const setCookie of res.headers.getSetCookie()) {
    for (const [name, attributes] of parseSetCookieHeader(setCookie)) {
      store.set(name, attributes.value, toCookieOptions(attributes));
    }
  }
}
