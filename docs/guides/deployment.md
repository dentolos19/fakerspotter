# Deployment

[Alchemy](https://alchemy.run) deploys every Cloudflare resource from [`alchemy.run.ts`](../../alchemy.run.ts): the `fakerspotter-app` Worker on `fakerspotter.dennise.me`, built from the TanStack Start app by `Website.Vite`. It builds the app and creates or updates everything in one step. See [ADR 0003](../decisions/0003-alchemy-without-infisical.md).

| Command                           | Action                                                               |
| --------------------------------- | -------------------------------------------------------------------- |
| `just plan`                       | Preview the changes `just deploy` would make, with the same options. |
| `just drift`                      | Compare the `production` stage with Cloudflare and report changes.   |
| `just deploy`                     | Deploy the `production` stage.                                       |
| `just environment=staging deploy` | Deploy a separate `staging` stage.                                   |
| `just environment=<name> destroy` | Delete every resource of a stage. Without `environment`, it refuses. |

## Stages

`environment` selects the stage. An empty environment or `production` deploys the `production` stage; any other name deploys its own stage. `workerName` in `alchemy.run.ts` is the only hard-coded name, and every resource name derives from it. The `production` stage's app Worker is `fakerspotter-app`, and every other stage appends its name, so the `staging` stage's Worker is `fakerspotter-app-staging`. The stack adopts nothing, so a name that already exists in Cloudflare fails the deploy instead of taking over a live resource. Only `production` is served on `fakerspotter.dennise.me`; other stages use their `workers.dev` URL.

Deployed stages keep their state in Cloudflare, in the `fakerspotter-state` Worker, so CI and every machine with the Cloudflare credentials share it. State is encrypted with `ALCHEMY_PASSWORD`; keep it in a password manager. The deployment token needs access to Workers Scripts, Workers KV, and the `fakerspotter.dennise.me` zone's Workers routes.

## Credentials

The app has no secrets, so there is no Infisical project. The stack reads only the process environment. Supply `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, and `ALCHEMY_PASSWORD` in the shell, or in a local `.env` that `just` loads. When the Worker first needs a secret, follow the consequences in [ADR 0003](../decisions/0003-alchemy-without-infisical.md).

## Automatic Deployment

A push to `main` runs the [Alchemy Deployment workflow](../../.github/workflows/deploy.yml) after the [Quality Gate](../../.github/workflows/test.yml) passes. It uses the GitHub `Production` environment, sets the deployment credentials from repository secrets, and runs `just deploy --yes`, since a push to `main` approves the plan printed in the log. A manual run deploys the selected branch. A second push waits for the running deployment instead of cancelling it, so a deployment never stops halfway through applying.

## Protection

In the `production` stage, the Worker carries a removal policy of `protect`. A plan that would replace or delete it, including `just environment=production destroy`, fails before anything is applied. To replace or delete it on purpose, remove `protect` from [`alchemy.run.ts`](../../alchemy.run.ts) and deploy first. Other stages are not protected.

`AppIsrCache` is a leftover KV namespace from Vinext that waits for one deployment before it can be removed. See [ADR 0005](../decisions/0005-tanstack-start.md).

## Drift Check

The [Alchemy Drift Check workflow](../../.github/workflows/drift.yml) runs every Saturday at 00:00 UTC and on demand. It runs `just drift`, which compares the `production` stage with Cloudflare, so a dashboard edit to the Worker or its domain shows up. The command never repairs. It exits with 2 when it finds drift and 3 when it cannot check a resource, and either fails the job and emails the owner. The workflow uses the same deployment credentials as the deployment workflow but not the `Production` environment. To repair drift, review `just plan` and run `just deploy`.
