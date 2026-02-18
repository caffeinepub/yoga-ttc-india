import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { School } from '@/backend';

export function useSchool(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<School | null>({
    queryKey: ['school', id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSchoolById(id);
    },
    enabled: !!actor && !isFetching,
  });
}
