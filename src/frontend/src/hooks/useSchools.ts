import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { School } from '@/backend';

export function useSchools() {
  const { actor, isFetching } = useActor();

  return useQuery<School[]>({
    queryKey: ['schools'],
    queryFn: async () => {
      if (!actor) {
        throw new Error('Actor not initialized');
      }
      try {
        const schools = await actor.getAllSchools();
        return schools;
      } catch (error) {
        console.error('Failed to fetch schools:', error);
        throw error;
      }
    },
    enabled: !!actor && !isFetching,
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}
