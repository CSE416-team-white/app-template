# testing/

Test setup and utilities.

## Files

| File             | Description                                                 |
| ---------------- | ----------------------------------------------------------- |
| `setup.ts`       | Vitest setup — imports `@testing-library/jest-dom` matchers |
| `test-utils.tsx` | Custom `render()` that wraps components with app providers  |

## Writing Tests

Always use the custom `render` from here instead of `@testing-library/react`:

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@/testing/test-utils';
import { MyComponent } from './my-component';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

This ensures all providers (QueryClient, etc.) are available in tests.

## Test File Naming

Put test files next to the code they test:

```
components/ui/button.tsx
components/ui/button.test.tsx
features/teams/api/get-teams.ts
features/teams/api/get-teams.test.ts
```
