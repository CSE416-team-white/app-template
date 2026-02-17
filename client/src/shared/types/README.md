# shared/types/

Generic TypeScript types used across multiple features.

## Files

| File        | Description                                                           |
| ----------- | --------------------------------------------------------------------- |
| `api.ts`    | `BaseEntity`, `ApiResponse`, `ApiError` — shapes matching the backend |
| `common.ts` | Type utilities (`Nullable`, `Optional`)                               |

## Rules

- Feature-specific types go in `features/[name]/types/`
- Types here are **generic** — API shapes, utility types, common entities shared across features
