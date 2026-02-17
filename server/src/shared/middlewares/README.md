# shared/middlewares/

Global Express middleware used across all features.

## Available Middleware

| File               | Description                                              |
| ------------------ | -------------------------------------------------------- |
| `error-handler.ts` | Catches thrown errors and sends consistent JSON response |
| `validate.ts`      | Validates `req.body` against a Zod schema                |
| `async-handler.ts` | Wraps async route handlers so errors go to `next()`      |

## Usage

```ts
import { validate } from '../../shared/middlewares/validate.js';
import { asyncHandler } from '../../shared/middlewares/async-handler.js';

router.post(
  '/',
  validate(schema),
  asyncHandler(async (req, res) => {
    const result = await someService(req.body);
    res.json({ data: result });
  }),
);
```

## Adding Middleware

```ts
// shared/middlewares/require-auth.ts
import { type Request, type Response, type NextFunction } from 'express';

export function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }
  // verify token, attach user to req
  next();
}
```

Feature-specific middleware (like API key validation) goes in `features/[name]/middlewares/`.
