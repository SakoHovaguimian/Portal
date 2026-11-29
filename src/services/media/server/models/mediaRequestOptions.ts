import type { BackendForward } from '@/services/api/models/backendForward';

import type { MediaActor } from './mediaActor';

export interface MediaRequestOptions {
  request: Request;
  path: string;
  actor: MediaActor | null;
  demoMode: boolean;
  forward?: BackendForward;
}
