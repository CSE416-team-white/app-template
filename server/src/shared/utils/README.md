# shared/utils/

Pure utility functions. No Express, no Mongoose — just helpers.

## Available Utils

| File           | Description                              |
| -------------- | ---------------------------------------- |
| `api-error.ts` | Custom error class with HTTP status code |

## Usage

```ts
import { ApiError } from '../../shared/utils/api-error.js';

// In a service:
throw new ApiError(404, 'Player not found');
throw new ApiError(403, 'Not authorized to edit this team');

// The error handler middleware picks up the status automatically.
```

## Adding Utils

```ts
// shared/utils/crypto.ts
import crypto from 'crypto';

export function generateToken(length: number = 32): string {
  return crypto.randomBytes(length).toString('hex');
}

export function hashPassword(password: string): string {
  // bcrypt, argon2, etc.
}
```
