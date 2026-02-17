# features/

Feature modules — the main organizational pattern for the frontend.

## Structure

Each feature is self-contained:

```
features/
├── players/
│   ├── api/          # Fetch functions + React Query hooks
│   ├── components/   # UI specific to this feature
│   ├── hooks/        # Hooks specific to this feature
│   └── types/        # Types specific to this feature
└── draft/
    ├── components/
    ├── hooks/
    └── types/
```

## Adding a New Feature

1. Create the folder: `features/[name]/`
2. Add subfolders as needed (you don't need all of them)
3. Build types → api hooks → components
4. Import the components in the page (`app/[name]/page.tsx`)

## Rules

- Features **cannot import from other features**
- If two features need the same thing, move it to `shared/`
- Pages in `app/` compose feature components — they import from features, not the other way around
- Each subfolder is optional — only create what you need

## Example API Hook

```tsx
// features/players/api/get-players.ts
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { Player } from '../types';

function getPlayers(): Promise<Player[]> {
  return api.get('/players');
}

export function useGetPlayers() {
  return useQuery({
    queryKey: ['players'],
    queryFn: getPlayers,
  });
}
```

## Example Feature Component

```tsx
// features/players/components/players-list.tsx
import { useGetPlayers } from '../api/get-players';
import { LoadingSpinner } from '@/shared/components/feedback/loading-spinner';

export function PlayersList() {
  const { data: players, isLoading } = useGetPlayers();
  if (isLoading) return <LoadingSpinner />;
  return (
    <ul>
      {players?.map((p) => (
        <li key={p._id}>{p.name}</li>
      ))}
    </ul>
  );
}
```
