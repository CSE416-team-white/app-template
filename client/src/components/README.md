# components/

Shared UI components used across the entire app. These are **not** feature-specific.

## Structure

```
components/
├── ui/          # Base UI primitives (buttons, inputs, modals, etc.)
├── errors/      # Error display components (fallbacks, error pages)
└── layouts/     # Layout pieces (navbar, sidebar, footer, etc.)
```

## Rules

- Components here are **generic and reusable** — they don't know about specific features
- Feature-specific components go in `features/[feature]/components/` instead
- Use named exports (not default exports)
- One component per file, kebab-case filenames

## Adding a Component

Example: adding a reusable input component.

```tsx
// src/components/ui/input.tsx
import { cn } from '@/utils/cn';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500',
        className,
      )}
      {...props}
    />
  );
}
```

## Adding a Layout Component

```tsx
// src/components/layouts/navbar.tsx
import { cn } from '@/utils/cn';

export function Navbar({ className }: { className?: string }) {
  return (
    <nav
      className={cn(
        'flex items-center justify-between border-b px-6 py-4',
        className,
      )}
    >
      <span className="text-lg font-bold">My App</span>
      {/* nav links, user menu, etc. */}
    </nav>
  );
}
```

Then use it in a layout:

```tsx
// src/app/(app)/layout.tsx
import { Navbar } from '@/components/layouts/navbar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="p-8">{children}</main>
    </div>
  );
}
```
