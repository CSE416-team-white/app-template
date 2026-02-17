# shared/components/

Reusable UI components shared across the app.

## Folders

| Folder      | What goes here       | Examples                                    |
| ----------- | -------------------- | ------------------------------------------- |
| `ui/`       | Base primitives      | Button, Card, Input, Table, Modal, Dropdown |
| `layout/`   | App shell components | Header, Sidebar, Footer, Navigation         |
| `feedback/` | User feedback        | LoadingSpinner, ErrorMessage, Toast         |

## Adding a Component

```tsx
// shared/components/ui/card.tsx
import { cn } from '@/shared/utils/cn';

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('rounded-lg border bg-white p-6 shadow-sm', className)}>
      {children}
    </div>
  );
}
```

## If Using a UI Library (Chakra, shadcn, etc.)

UI library components replace what's in `ui/`. You can either:

- Delete `ui/` and use the library directly
- Keep `ui/` as wrappers around library components for consistency
