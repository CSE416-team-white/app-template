# config/

Centralized configuration. All environment variables are read here and exported as a typed object.

## Usage

```ts
import { config } from '../config/index.js';

console.log(config.port); // number
console.log(config.mongodbUri); // string
console.log(config.jwtSecret); // string
```

## Adding Config Values

1. Add the variable to `.env.example` with a comment
2. Add it to `config/index.ts` with a default value
3. Import from `config` wherever needed — never read `process.env` directly elsewhere
