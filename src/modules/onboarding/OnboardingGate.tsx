'use client';

import { redirect, usePathname, useSearchParams } from 'next/navigation';
import type { Route } from 'next';

import { QueryBoundary, InlineLoading } from '@/components/ui';
import { useRuntimeConfig } from '@/providers/RuntimeProvider';

import { useOnboarding } from './hooks';
import type { OnboardingGateProps } from './models/onboardingGateProps';
import { isOnboardingRecoveryPath } from './onboardingConfiguration';

export function OnboardingGate({ children }: OnboardingGateProps) {

  const pathname = usePathname();
  const runtime = useRuntimeConfig();
  const enabled = runtime.onboardingEnabled ?? runtime.demoMode;
  const query = useOnboarding(enabled);
  const recovery = isOnboardingRecoveryPath(pathname);

  if (!enabled || recovery) { return children; }
  if (query.data && !query.data.completedAt) { return <OnboardingRedirect />; }
  return (
    <QueryBoundary query={query} loadingFallback={<InlineLoading />}>
      {() => children}
    </QueryBoundary>
  );

}

function OnboardingRedirect() {

  const pathname = usePathname();
  const search = useSearchParams().toString();
  const target = search ? `${pathname}?${search}` : pathname;
  return redirect(`/onboarding?redirectTo=${encodeURIComponent(target)}` as Route);

}
