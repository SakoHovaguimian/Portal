import { z } from 'zod';

import { OnboardingPreferencesSchema } from './onboardingPreferences';
import { OnboardingProfileSchema } from './onboardingProfile';
import { OnboardingStepSchema } from './onboardingStep';

export const OnboardingProgressSchema = z.object({
  currentStep: OnboardingStepSchema,
  completedSteps: z.array(OnboardingStepSchema),
  profile: OnboardingProfileSchema,
  preferences: OnboardingPreferencesSchema,
  completedAt: z.iso.datetime().nullable(),
  updatedAt: z.iso.datetime(),
});

export type OnboardingProgress = z.infer<typeof OnboardingProgressSchema>;
