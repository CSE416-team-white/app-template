# utils/

Pure utility functions. No React, no side effects — just helpers.

## Files

| File    | Description                                                 |
| ------- | ----------------------------------------------------------- |
| `cn.ts` | `cn()` — merges Tailwind classes with clsx + tailwind-merge |

## Adding Utilities

```tsx
// src/utils/format-date.ts
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}
```

```tsx
// src/utils/sleep.ts
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
```
