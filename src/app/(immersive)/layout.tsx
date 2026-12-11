import { redirect } from 'next/navigation';

import { getServerSession } from '@/lib/server/getServerSession';
import type { ChildrenProps } from '@/models/childrenProps';
import { AppProviders } from '@/providers/AppProviders';

import { getInitialOnboarding } from '@/modules/onboarding/server/getInitialOnboarding';

export default async function ImmersiveLayout({
  children,
}: ChildrenProps) {

  const session = await getServerSession();

  if (!session) {
    redirect('/login');
  }

  const initialOnboarding = await getInitialOnboarding(session.user.id);
  return (
    <AppProviders session={session} initialOnboarding={initialOnboarding}>
      {children}
    </AppProviders>
  );

}
