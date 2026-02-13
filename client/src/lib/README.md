# lib/

Pre-configured library instances. These are app-wide singletons — import them anywhere.

## Files

| File             | Description                               |
| ---------------- | ----------------------------------------- |
| `api-client.ts`  | Axios instance pointed at the backend API |
| `react-query.ts` | QueryClient with default options          |

## Adding a New Library

If you add a library that needs configuration (auth provider, analytics, etc.), create a file here.

Example: adding a socket.io client.

```tsx
// src/lib/socket.ts
import { io } from 'socket.io-client';

export const socket = io(process.env.NEXT_PUBLIC_API_URL!, {
  autoConnect: false,
});
```

Example: adding an auth library.

```tsx
// src/lib/auth.ts
// Centralize auth logic here — token storage, login/logout, etc.
// Then import from @/lib/auth wherever needed.
```
