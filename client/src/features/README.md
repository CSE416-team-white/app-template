# features/

**This is the main organizational pattern.** Each feature is a self-contained module with its own API hooks, components, types, and hooks.

## Structure

```
features/
└── [feature-name]/
    ├── api/          # API calls + React Query hooks
    ├── components/   # Feature-specific components
    ├── hooks/        # Feature-specific hooks
    └── types/        # Feature-specific types
```

Not every feature needs all subfolders — only create what you use.

## Rules

1. **Features don't import from other features.** If two features need the same thing, move it to the shared `components/`, `hooks/`, or `types/` folders.
2. **Features own their API layer.** Each feature defines its own fetch functions and React Query hooks.
3. **Pages import from features, not the other way around.** A page composes feature components together.

## Creating a New Feature

Example: adding a `teams` feature.

### 1. Define types

```tsx
// src/features/teams/types/index.ts
import { BaseEntity } from '@/types/api';

export type Team = BaseEntity & {
  name: string;
  owner: string;
  members: string[];
};
```

### 2. Add API hooks

```tsx
// src/features/teams/api/get-teams.ts
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Team } from '../types';

export function getTeams(): Promise<Team[]> {
  return api.get('/teams');
}

export function useGetTeams() {
  return useQuery({
    queryKey: ['teams'],
    queryFn: getTeams,
  });
}
```

```tsx
// src/features/teams/api/create-team.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Team } from '../types';

type CreateTeamData = { name: string };

export function useCreateTeam() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTeamData): Promise<Team> =>
      api.post('/teams', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
  });
}
```

### 3. Build feature components

```tsx
// src/features/teams/components/teams-list.tsx
import { useGetTeams } from '../api/get-teams';

export function TeamsList() {
  const { data: teams, isLoading } = useGetTeams();
  if (isLoading) return <p>Loading...</p>;
  return (
    <ul>
      {teams?.map((team) => (
        <li key={team._id}>{team.name}</li>
      ))}
    </ul>
  );
}
```

### 4. Use in a page

```tsx
// src/app/(app)/teams/page.tsx
import { TeamsList } from '@/features/teams/components/teams-list';

export default function TeamsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Teams</h1>
      <TeamsList />
    </div>
  );
}
```
