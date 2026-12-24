# Agent Instructions

Faker Spotter is a cyberwellness toolkit that teaches students to identify fake news through a three-room quiz game. It was built for the National Cyberwellness Advocacy Challenge 2021 and runs as a Cloudflare Worker.

## Commands

- `just check`: Lint, format, and type check with Bun. It can rewrite files.
- `just test`: Run every test. It needs no services.
- `bun test tests/<topic>.test.ts`: Run one test file.
- `just secure`: Scan for leaked secrets, vulnerable dependencies, unsafe workflows, and risky code. It needs Docker and uv.
- `just drift`: Report changes made outside Alchemy to the production resources. Never repairs.
- `just destroy`: Delete every resource of a stage. Refuses to run without an explicit `environment`.

## Rules

- Keep React Bootstrap instead of moving to shadcn/ui and Tailwind CSS. See [0005](docs/decisions/0005-tanstack-start.md).
- Declare the Worker and any bindings in [`alchemy.run.ts`](alchemy.run.ts). The app has no secrets, so there is no Infisical project. See [0003](docs/decisions/0003-alchemy-without-infisical.md).
- Quiz content lives in static JSON under `public/database/`, and page copy lives in Markdown under `public/assets/`. Edit those files to change content.
- Player progress is stored in `localStorage` through [`src/lib/settings.ts`](src/lib/settings.ts). Keep its keys, or players lose their progress.
- Pushing to `main` deploys production. See [Deployment](docs/guides/deployment.md#automatic-deployment).

## Documentation

- [Product Specifications](PRODUCT.md)
- [Design System](DESIGN.md)
- [Documentation Guidelines](docs/README.md)
- [Local Development](docs/guides/development.md)
- [Deployment](docs/guides/deployment.md)
- [Security Checks](docs/guides/security-checks.md)
