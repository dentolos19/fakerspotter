# Agent Instructions

Faker Spotter is a cyberwellness toolkit that teaches students to identify fake news through a three-room quiz game. It was built for the National Cyberwellness Advocacy Challenge 2021 and runs as a Cloudflare Worker.

## Commands

- `just check`: Lints, formats, and type checks. It can rewrite files.
- `just test`: Runs every test. It needs no services.
- `bun test tests/<topic>.test.ts`: Runs one test file.
- `just secure`: Runs the [security checks](docs/guides/security-checks.md). It needs Docker and uv.

## Rules

- Pushing to `main` deploys production.
- Keep React Bootstrap instead of migrating to shadcn/ui and Tailwind CSS. See [0005](docs/decisions/0005-tanstack-start.md).
- Keep the `localStorage` keys in [`src/lib/settings.ts`](src/lib/settings.ts), or players lose their progress.
- Follow the content rules in [Local Development](docs/guides/development.md#content) when changing questions.

## Documentation

- [Product Specifications](PRODUCT.md)
- [Design System](DESIGN.md)
- [Documentation Guidelines](docs/README.md)
- [Local Development](docs/guides/development.md)
- [Deployment](docs/guides/deployment.md)
- [Security Checks](docs/guides/security-checks.md)
