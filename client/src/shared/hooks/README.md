# shared/hooks/

Reusable hooks that aren't tied to any single feature.

## Available Hooks

| Hook          | Description                                      |
| ------------- | ------------------------------------------------ |
| `useDebounce` | Delays a value update (search inputs, API calls) |
| `useToggle`   | Boolean toggle (modals, dropdowns)               |

## Adding a Hook

```ts
// shared/hooks/use-local-storage.ts
import { useState } from 'react';

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initial;
  });

  const set = (newValue: T) => {
    setValue(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  };

  return [value, set] as const;
}
```

## Rules

- If a hook is only used by one feature, keep it in `features/[name]/hooks/`
- Move it here when a second feature needs it
