import type { AppSession } from '@/models/appSession';
import type { ChildrenProps } from '@/models/childrenProps';

import type { OnboardingProgress } from '@/modules/onboarding/models/onboardingProgress';

export interface AppProvidersProps extends ChildrenProps {
  session: AppSession | null;
  initialOnboarding?: OnboardingProgress;
}
