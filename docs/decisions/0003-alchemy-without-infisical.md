# 0003. Deploy With Alchemy Without Infisical

- Status: Accepted, with `Website.Vinext` and its cache superseded by 0005
- Date: 2026-12-20
- Supersedes: [0002](0002-deployment-without-secrets-file.md), and the `cloudflare.config.ts` entrypoint in [0001](0001-vinext-and-bootstrap-stack.md). Vinext and React Bootstrap stay.

## Context

Faker Spotter deployed with the beta `cf` CLI from `cloudflare.config.ts` as the `fakerspotter` Worker on `fakerspotter.dennise.me`. The user's other Cloudflare apps, such as Pennywise and Space Tekong, deploy with Alchemy, and the conventions declare Cloudflare resources in `alchemy.run.ts` with application secrets in Infisical. The user asked on December 20, 2026 to move Faker Spotter to Alchemy like them. The app reads no environment variables and has no bindings beyond its static assets.

## Decision

- **Alchemy**: [`alchemy.run.ts`](../../alchemy.run.ts) declares the app with `alchemy` and `@alchemy.run/*` pinned to `2.0.0-beta.88`. Alchemy's `Website.Vinext` resource builds it from [`src/server.ts`](../../src/server.ts) and injects its own Cloudflare Vite plugin, so `vite.config.ts` registers only `vinext()`. It also adds `nodejs_compat`, a `VINEXT_KV_CACHE` namespace for Vinext's data cache, and the `ASSETS` binding. `just plan`, `just deploy`, and `just destroy` run Alchemy for a stage chosen by `environment`.
- **Worker**: The app deploys as a new Worker, `fakerspotter-app` in production and `fakerspotter-app-<stage>` elsewhere, and the stack adopts nothing. Only production is served on `fakerspotter.dennise.me`; other stages use `workers.dev`.
- **No Infisical**: The stack reads only the process environment, which supplies `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, and `ALCHEMY_PASSWORD`. There is no Infisical project, no `@alchemy.run/infisical` package, and no OIDC login or `INFISICAL_IDENTITY_ID` in the deployment workflow, so its job needs no `id-token` permission. This deviates from the conventions, which put application secrets in Infisical, because the app has none. `.env.template` was removed, since it only said that no variables are needed.
- **State**: Deployed state lives in the `fakerspotter-state` Worker, encrypted with `ALCHEMY_PASSWORD`; `alchemy dev` keeps its state on the machine.
- **Types**: The `cf` CLI generated the Worker and `next/*` types into `.cloudflare/types`. `tsconfig.json` now loads the `next/*` declarations from `vinext/types` instead, and checks `alchemy.run.ts`.

### Cutover

Production cut over on December 20, 2026, leaving the live `fakerspotter` Worker untouched until the new one served the domain:

1. `fakerspotter-app` was deployed on `workers.dev` only and checked there.
2. The `fakerspotter.dennise.me` custom domain moved to it in one call to the Workers domains API with `override_existing_origin`, with no failed requests.
3. The user asked for the old `fakerspotter` Worker to be deleted the same day.

### Alternatives Considered

- **Adopt the existing `fakerspotter` Worker.** Alchemy uploads a placeholder that answers every request with a 503 until the real upload finishes, as Space Tekong found, and renaming an adopted Worker later replaces and deletes it.
- **Detach the domain, then deploy.** The site is down until the new Worker attaches it.
- **Keep the `cf` CLI.** It works, but Faker Spotter would be the only app on a beta CLI.
- **Add an Infisical project anyway.** It would hold no secrets and add a login step to every deployment.
- **Use `Website.Vite` with the official Cloudflare plugin.** `Website.Vinext` already wires Vinext's RSC and SSR environments and its cache.

## Consequences

- One file describes the infrastructure, and a stage is one command away for testing.
- Losing `ALCHEMY_PASSWORD` loses access to anything Alchemy encrypts in state.
- When the Worker first reads a secret, add an Infisical project and the secrets provider as in Pennywise, restore `.env.template`, add the OIDC login to the workflow, and supersede this decision.
- Rolling back means redeploying `3a633ce` with the `cf` CLI, which recreates the `fakerspotter` Worker, and moving the domain back.
- On December 25, 2026, the production Worker was renamed in place from `fakerspotter-app` to `fakerspotter`, because the app's main resources share its plain name. Cloudflare kept the Worker's ID, domains, and data. Mentions of `fakerspotter-app` in earlier text use the old name.

### References

- [Deployment](../guides/deployment.md)
- [Alchemy Deployment Workflow](../../.github/workflows/deploy.yml)
