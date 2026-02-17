# shared/utils/

Pure utility functions. No React, no side effects.

## Available Utils

| File    | Description                                   |
| ------- | --------------------------------------------- |
| `cn.ts` | Tailwind class merger (clsx + tailwind-merge) |

## Adding Utils

```ts
// shared/utils/format-date.ts
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
```
