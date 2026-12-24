# Deployment

A push to `main` deploys production once the [Quality Gate](../../.github/workflows/test.yml) passes. [Alchemy](https://alchemy.run) then builds the app and updates every resource declared in [`alchemy.run.ts`](../../alchemy.run.ts). Preview a deployment with `just plan`.

A second push waits for the running deployment, since stopping one halfway can leave it partly applied. A manual run of the workflow deploys the branch it is started from.

## Stages

`just environment=staging deploy` creates a separate copy of the app on a `workers.dev` URL, and `just environment=staging destroy` deletes it. The stack adopts nothing, so a deployment fails when a resource name is already taken.

Production's Worker is protected: a plan that would replace or delete it fails before anything changes. To do it on purpose, deploy without `protect` first.

## Credentials

- Set `ALCHEMY_PASSWORD`, `CLOUDFLARE_ACCOUNT_ID`, and `CLOUDFLARE_API_TOKEN` in the shell, in `.env` for production, or in `.env.<name>` for another stage. The token needs access to Workers Scripts, Workers KV, and the zone's Workers routes.
- `ALCHEMY_PASSWORD` encrypts the secrets in the deployment state. Losing it loses them. The state is in the `denizen-state` Worker, which every project shares; see [0006](../decisions/0006-shared-state-store.md).
- The app has no secrets. Before adding one, follow the consequences in [0003](../decisions/0003-alchemy-without-infisical.md#consequences).

## Drift

The [Alchemy Drift workflow](../../.github/workflows/drift.yml) fails, and GitHub emails the owner, when a resource was changed outside Alchemy (exit code 2) or could not be checked (3). Read the printed plan, then undo the change by hand or run `just deploy --detect-drift`, since a plain `just deploy` does not notice it. Passing `--yes` or `--repair` to `just drift` changes production.
