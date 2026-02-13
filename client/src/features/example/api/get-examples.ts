import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Example } from '../types';

// 1. Plain fetch function — used by the hook, also useful for prefetching.
export function getExamples(): Promise<Example[]> {
  return api.get('/examples');
}

// 2. React Query hook — call this in components.
//    - queryKey: used for caching/invalidation. Namespace by feature.
//    - queryFn: the fetch function above.
export function useGetExamples() {
  return useQuery({
    queryKey: ['examples'],
    queryFn: getExamples,
  });
}
