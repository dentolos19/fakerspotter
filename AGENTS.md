# Agent Instructions

Faker Spotter is a cyberwellness toolkit that teaches students to identify fake news through a three-room quiz game. It was built for the National Cyberwellness Advocacy Challenge 2021 and runs as a Cloudflare Worker.

## Commands

- `just setup`: Install packages.
- `just install`: Install packages from the frozen lockfile.
- `just start`: Run the app through `alchemy dev` on port 3000.
- `just check`: Lint, format, and type check with Bun.
- `just test`: Run the Bun tests in `tests/`.
- `just secure`: Scan for leaked secrets, vulnerable dependencies, unsafe workflows, and risky code. See [Security Checks](docs/guides/security-checks.md).
- `just plan`: Preview what `just deploy` would create or change.
- `just drift`: Report changes made in Cloudflare outside this repository. Exits with 2 when it finds drift and never repairs.
- `just deploy`: Build the app and create or update every resource with Alchemy. Set `environment=<name>` to deploy another stage.
- `just destroy`: Delete every resource of a stage. Refuses to run without an explicit `environment`.

## Stack

Vinext (Next.js App Router on Vite) on Cloudflare Workers, deployed with Alchemy, with React 19, React Bootstrap and Bootstrap 5 Sass, SWR, and Bun, and no database or server state.

## Rules

- Keep the Next.js App Router code on Vinext and React Bootstrap instead of migrating to TanStack Start and shadcn/ui. See [0001](docs/decisions/0001-vinext-and-bootstrap-stack.md).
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
