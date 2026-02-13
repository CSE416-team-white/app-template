import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Example } from '../types';

type CreateExampleData = {
  title: string;
  body: string;
};

export function createExample(data: CreateExampleData): Promise<Example> {
  return api.post('/examples', data);
}

// Mutation hook — call this in components that create data.
// After a successful mutation, invalidate the list query so it refetches.
export function useCreateExample() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createExample,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['examples'] });
    },
  });
}
