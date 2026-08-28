# PyGo Framework Docs

Documentation for the [PyGo Framework](https://github.com/PyGo-Labs/pygo-framework) — an ultralight dual-language web framework (Go HTTP layer + Python domain layer over a local UDS with MessagePack).

Live site: https://pygo-docs.vercel.app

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
├── index.mdx            # English homepage (splash)
├── guides/              # welcome, getting-started, installation, architecture, core-concepts
│   ├── tutorial-*.md    # task-focused tutorials (storage, multitenancy, queue, logger, validator, mailer)
│   └── pygo-mcp.md      # Model Context Protocol server
├── features/            # enum, array, map, optional, foreignkey, scalars
└── reference/           # cli, configuration, runtime-api
```

Spanish translations live under `src/content/docs/es/`.

## Notes

- This site documents PyGo **v2.2.4**. The framework has no DSL and no transpiler;
  Go owns the web layer and Python owns the domain layer.
- The GitHub repository is `PyGo-Labs/pygo-framework` (not `Ander-Labs/pygo`).

## License

MIT
