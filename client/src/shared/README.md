# shared/

Frontend-only shared code used across multiple features.

## Structure

```
shared/
├── components/
│   ├── ui/          # Base UI primitives (button, card, input, table)
│   ├── layout/      # App shell (header, sidebar, footer)
│   └── feedback/    # Loading spinners, error messages, toasts
├── hooks/           # Reusable hooks (useDebounce, useToggle, etc.)
├── types/           # Generic frontend types (API shapes, utilities)
└── utils/           # Pure helper functions (cn, formatters)
```

## Rules

- Only put things here that are used by **2+ features**
- If something is feature-specific, keep it in `features/[name]/`
- Move things here when a second feature needs them, not before
