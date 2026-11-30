import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { CardContent, CardHeader, Container } from '@karasu-lab/ui';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return { title: t('signOutComplete.title') };
}

export default async function SignOutCompletePage() {
  const t = await getTranslations();

  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <Container className="max-w-sm">
        <CardHeader className="text-lg font-semibold">{t('signOutComplete.title')}</CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">{t('signOutComplete.message')}</p>
          <a
            href="/sign-in"
            className="inline-flex h-8 w-full items-center justify-center rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground"
          >
            {t('signOutComplete.signIn')}
          </a>
        </CardContent>
      </Container>
    </main>
  );
}
