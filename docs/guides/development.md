# Local Development

This guide covers what goes beyond the [README Setup](../../README.md#setup): the local stage, content, and checks. Product behavior is in [`PRODUCT.md`](../../PRODUCT.md).

## Local Stage

- `just start` runs `alchemy dev` from [`alchemy.run.ts`](../../alchemy.run.ts) on port 3000. The Worker runs on this machine, and the stage's state stays in `.alchemy/`. Nothing is created in Cloudflare.
- The local stage is named after the user, such as `dev_dennise`. It needs no secrets or credentials.
- Delete `.alchemy/` to start again with a clean local stage.
- `just install` regenerates the route tree in `src/routeTree.gen.ts`, and the dev server keeps it current.

## Content

- Quiz content lives in static JSON under `public/database/`, and page copy lives in Markdown under `public/assets/`.
- Word Room 1 facts so they stay true over time, and check them against a reliable source. Avoid current office holders and records.
- Every item in `news.json` needs an `imageAlt` that describes the photo without giving away the answer. Add an `explanation` only when a fact check or official source supports it.
- Player progress is stored in `localStorage` through [`src/lib/settings.ts`](../../src/lib/settings.ts), so clear the site's storage to start a new game. A room in progress is stored by the text of its questions, so changing a question that a player has seen starts that room again.

## Bindings

The app reads no bindings or environment variables. If it needs one, declare it on the Worker's `env` in `alchemy.run.ts`, read it with `import { env } from "cloudflare:workers"`, and type `env` from the stack in a `src/worker-env.ts` that extends `Cloudflare.Env` with `Cloudflare.InferEnv<typeof App>`.

## Checks

- `just check` runs lint fixes, formatting, and type checks with Bun. It can rewrite files.
- `just test` runs the suites in `tests/*.test.ts`.
- `just secure` runs the [security checks](security-checks.md).
- The [Quality Gate](../../.github/workflows/test.yml) runs `just check` and `just test` on pull requests and before every deployment.
