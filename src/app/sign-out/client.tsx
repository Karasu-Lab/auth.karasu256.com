'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { LoadingView } from '@karasu-lab/ui';
import { useSdk } from '@/lib/auth/client';
import { signOutOnServer } from './actions';

export function SignOutClient() {
  const {
    sdk: { authClient },
  } = useSdk();
  const t = useTranslations();

  useEffect(() => {
    async function performSignOut() {
      try {
        await signOutOnServer();
      } catch {}
      try {
        await authClient.signOut();
      } finally {
        window.location.replace('/sign-out/complete');
      }
    }
    performSignOut();
  }, [authClient]);

  return <LoadingView message={t('settings.signingOut')} />;
}
