# types/

Shared TypeScript types used across the app.

## Rules

- Feature-specific types go in `features/[feature]/types/` instead
- Types here are **generic** — API response shapes, common entities, utility types

## Files

| File     | Description                                                           |
| -------- | --------------------------------------------------------------------- |
| `api.ts` | `BaseEntity`, `ApiResponse`, `ApiError` — shapes matching the backend |

## Adding Types

```tsx
// src/types/auth.ts
export type User = {
  _id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
};

export type AuthResponse = {
  user: User;
  token: string;
};
```
