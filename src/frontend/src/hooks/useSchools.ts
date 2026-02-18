import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { School } from '@/backend';

export function useSchools() {
  const { actor, isFetching } = useActor();

  return useQuery<School[]>({
    queryKey: ['schools'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSchools();
    },
    enabled: !!actor && !isFetching,
  });
}
