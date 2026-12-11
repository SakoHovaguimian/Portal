import 'server-only';

import { getContainer } from '@/container';
import { getEffectiveRuntime } from '@/services/demo/demoRuntime';
import { getDemoState } from '@/services/demo/demoState';

import { getDemoOnboardingProgress } from '../demo/onboardingState';
import { OnboardingProgressSchema } from '../models/onboardingProgress';

// **************************************
// MARK: - READ INITIAL ONBOARDING PROGRESS
// **************************************

export async function getInitialOnboarding(userId: string) {

  const runtime = await getEffectiveRuntime();
  if (!runtime.onboardingEnabled) { return; }
  if (runtime.demoMode) {

    const current = getDemoState().users.find((user) => user.id === userId);
    if (!current || current.disabled || current.deleted) { return; }
    return OnboardingProgressSchema.safeParse(getDemoOnboardingProgress(current)).data;

  }

  const container = await getContainer(runtime.demoMode);
  try {

    const session = await container.sessionService.valid();
    if (!session || session.user.id !== userId) { return; }
    const progress = await container.apiClient.request<unknown>('/onboarding', session.auth.idToken, {
      signal: AbortSignal.timeout(3000),
    });
    return OnboardingProgressSchema.safeParse(progress).data;

  } catch {
    // Leave the gate closed. The existing browser query handles retry and recovery.
    return undefined;
  }

}
