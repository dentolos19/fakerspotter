# Agent Instructions

Faker Spotter is a cyberwellness toolkit that teaches students to identify fake news through a three-room quiz game. It was built for the National Cyberwellness Advocacy Challenge 2021 and runs as a Cloudflare Worker.

## Commands

- `just setup`: Install packages and generate the route tree.
- `just install`: Install packages from the frozen lockfile and generate the route tree.
- `just start`: Run the app through `alchemy dev` on port 3000.
- `just check`: Lint, format, and type check with Bun.
- `just test`: Run the Bun tests in `tests/`.
- `just secure`: Scan for leaked secrets, vulnerable dependencies, unsafe workflows, and risky code. See [Security Checks](docs/guides/security-checks.md).
- `just plan`: Preview what `just deploy` would create or change.
- `just drift`: Report changes made in Cloudflare outside this repository. Exits with 2 when it finds drift and never repairs.
- `just deploy`: Build the app and create or update every resource with Alchemy. Set `environment=<name>` to deploy another stage.
- `just destroy`: Delete every resource of a stage. Refuses to run without an explicit `environment`.

## Stack

TanStack Start with React 19 on Cloudflare Workers, deployed with Alchemy, with React Bootstrap, Bootstrap 5, SWR, and Bun, and no database or server state.

## Rules

- Keep React Bootstrap instead of moving to shadcn/ui and Tailwind CSS. See [0005](docs/decisions/0005-tanstack-start.md).
- Declare the Worker and any bindings in [`alchemy.run.ts`](alchemy.run.ts). The app has no secrets, so there is no Infisical project. See [0003](docs/decisions/0003-alchemy-without-infisical.md).
- Quiz content lives in static JSON under `public/database/`, and page copy lives in Markdown under `public/assets/`. Edit those files to change content.
- Player progress is stored in `localStorage` through [`src/lib/settings.ts`](src/lib/settings.ts).

## Documentation

- [Product Specifications](PRODUCT.md)
- [Design System](DESIGN.md)
- [Documentation Guidelines](docs/README.md)
- [Local Development](docs/guides/development.md)
- [Deployment](docs/guides/deployment.md)
- [Security Checks](docs/guides/security-checks.md)
