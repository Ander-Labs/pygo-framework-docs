# PyGo Framework Docs

Documentation for the [PyGo Framework](https://github.com/Ander-Labs/pygo-framework) — an ultralight Go+Python+HTMX full-stack framework.

## Stack

- **Astro 7** + **Starlight 0.41.5**
- **Tailwind CSS 4** for styling
- **pnpm** as package manager

## Development

Install dependencies:

```bash
pnpm install
```

Start the dev server:

```bash
pnpm dev
```

Build for production:

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

## Documentation Structure

```
src/content/docs/
├── index.mdx          # English homepage (splash)
├── guides/
│   ├── welcome.md
│   ├── getting-started.md
│   ├── installation.md
│   ├── architecture.md
│   └── core-concepts.md
├── features/
│   ├── enum.md
│   ├── foreignkey.md
│   ├── array.md
│   ├── map.md
│   ├── optional.md
│   └── scalars.md
└── reference/
    ├── cli.md
    ├── configuration.md
    ├── runtime-api.md
    └── transpiler-api.md
```

Spanish translations live under `src/content/docs/es/`.

## PyGo Color Palette

- **Blue**: `#2563EB` (primary)
- **Green**: `#10B981` (accent)
- **Yellow**: `#F59E0B` (warning)
- **Dark**: `#0F172A` (background)

## License

MIT
