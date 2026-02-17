# testing/

Test infrastructure — NOT where tests go. Tests live next to the code they test.

## Files

| File             | Description                                                 |
| ---------------- | ----------------------------------------------------------- |
| `setup.ts`       | Vitest setup — imports `@testing-library/jest-dom` matchers |
| `test-utils.tsx` | Custom `render()` that wraps components with app providers  |

## Writing Tests

Always use the custom `render` from here:

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@/testing/test-utils';
import { Button } from '@/shared/components/ui/button';

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});
```

## When to Update

When you add a new provider to `app/providers.tsx`, add it to `test-utils.tsx` too so tests have the same environment.
