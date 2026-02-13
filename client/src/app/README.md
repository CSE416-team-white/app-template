# app/

Next.js App Router — pages, layouts, and providers live here.

## How It Works

- Each folder becomes a route (e.g., `dashboard/page.tsx` → `/dashboard`)
- `layout.tsx` wraps all pages at that level
- `page.tsx` is the actual page content
- Route groups like `(app)` organize routes without affecting the URL

## Structure

```
app/
├── layout.tsx        # Root layout (html, body, providers)
├── page.tsx          # Landing page (/)
├── providers.tsx     # Client-side providers (QueryClient, etc.)
├── globals.css       # Tailwind imports
└── (app)/            # Route group for authenticated pages
    ├── layout.tsx    # App layout (navbar, sidebar, etc.)
    └── dashboard/
        └── page.tsx  # /dashboard
```

## Adding a New Page

1. Create a folder with the route name:
   ```
   src/app/(app)/settings/page.tsx
   ```
2. Export a default component:
   ```tsx
   export default function SettingsPage() {
     return <div>Settings</div>;
   }
   ```
3. It's now accessible at `/settings`.

## Adding Providers

Wrap new providers in `providers.tsx`:

```tsx
// src/app/providers.tsx
'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ChakraProvider } from '@chakra-ui/react'; // example
import { queryClient } from '@/lib/react-query';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ChakraProvider>{children}</ChakraProvider>
    </QueryClientProvider>
  );
}
```
