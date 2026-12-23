# 0004. Protect Production and Check Drift

- Status: Accepted, with the cache namespace and static pages superseded by 0005
- Date: 2026-12-21

## Context

An audit of the Alchemy setup found four gaps. A second push to `main` cancelled a deployment in the middle of applying. Nothing stopped a plan from replacing or deleting the production Worker or its cache namespace. Nothing noticed edits made in the Cloudflare dashboard. The Worker's `observability` block also omitted the top-level `enabled` flag.

## Decision

- **Deployment queue**: The deployment workflow sets `cancel-in-progress: false`, so a second push waits.
- **Protection**: [`alchemy.run.ts`](../../alchemy.run.ts) pipes `RemovalPolicy.protect` onto the app in the `production` stage only. It covers the Worker and the `VINEXT_KV_CACHE` namespace that `Website.Vinext` creates. The app has no D1, R2, Vectorize, or Queue resources.
- **Drift check**: [`drift.yml`](../../.github/workflows/drift.yml) runs `just drift` weekly and on demand with the deployment credentials, outside the `Production` environment. It passes neither `--repair` nor `--yes`, so it only reports.
- **Observability**: The block now sets `enabled: true`.
- **Static pages**: No change. The audit suggested `export const dynamic = "force-static"` to stop pages being served `no-store`. A production build with and without it behaved the same: Vinext already classifies the pages as static, serves the first request with `no-store`, and every later request from the cache with `s-maxage=31536000`. The build report lists the routes as unknown either way. The `no-store` seen live is that first, uncached response, so the setting would add nothing. It would also forbid reading request data in the layout later.

## Consequences

- Replacing or deleting the production Worker or cache namespace needs a deployment that drops `protect` first.
- The drift job needs the deployment token, because Alchemy reads its state through a Worker. It runs only on the schedule and by hand.
- Queued deployments run one after another, so back-to-back pushes take longer.
