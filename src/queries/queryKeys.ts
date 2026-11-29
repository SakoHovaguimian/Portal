import { createQueryKeyStore } from '@lukemorales/query-key-factory';

/**
 * Query keys shared by the user directory, feature requests, and dashboard.
 * Other features own their query keys in their modules.
 *
 * @example
 * // In a hook:
 * useQuery({
 *   queryKey: queryKeys.users.detail(userId).queryKey,
 *   queryFn: () => fetchUser(userId),
 * });
 *
 * @example
 * // For invalidation:
 * queryClient.invalidateQueries({ queryKey: queryKeys.users._def });
 */
export const queryKeys = createQueryKeyStore({
  users: {
    list: (query: string) => [query],
    detail: (userId: string) => [userId],
  },
  featureRequests: {
    list: (query: string) => [query],
    detail: (featureRequestId: string) => [featureRequestId],
  },
  dashboard: {
    overview: null,
    models: null,
    modelDetail: (modelKey: string) => [modelKey],
    records: (modelKey: string, search: string) => [modelKey, search],
  },
});

/**
 * Stale time configuration for different query types.
 * Values are in milliseconds.
 */
export const staleTimes = {
  users: 1000 * 60, // 1 minute
  featureRequests: 1000 * 30, // 30 seconds
  dashboard: 1000 * 15, // 15 seconds
} as const;
