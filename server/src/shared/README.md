# shared/

Backend-only shared code used across multiple features.

## Structure

```
shared/
├── middlewares/     # Global Express middleware
├── types/          # Type extensions (Express, Mongoose)
└── utils/          # Pure helpers (ApiError, crypto, formatters)
```

## Rules

- Only put things here that are used by **2+ features**
- Feature-specific middleware goes in `features/[name]/middlewares/`
- Move things here when a second feature needs them
