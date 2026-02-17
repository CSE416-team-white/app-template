# lib/

External library configurations. App-wide singletons.

## Files

| File             | Description                                          |
| ---------------- | ---------------------------------------------------- |
| `axios.ts`       | Configured Axios instance pointed at the backend API |
| `react-query.ts` | QueryClient with default options                     |

## Adding a New Library Config

```ts
// lib/socket.ts
import { io } from 'socket.io-client';

export const socket = io(process.env.NEXT_PUBLIC_API_URL, {
  autoConnect: false,
});
```

Then import it wherever needed: `import { socket } from '@/lib/socket'`
