# 0005. TanStack Start

- Status: Accepted
- Date: 2026-12-23
- Supersedes: [0001](0001-vinext-and-bootstrap-stack.md), the `Website.Vinext` resource in [0003](0003-alchemy-without-infisical.md), and the cache namespace in [0004](0004-protect-production-and-check-drift.md).

## Context

Faker Spotter ran its Next.js App Router code on Vinext, while the owner's other web apps use TanStack Start. It needed its own patterns for routing, types, and builds, and brought in React Server Components, Sass, and a KV cache for pages that render the same HTML for everyone. The owner approved the migration.

## Decision

- **Framework**: Move the pages to TanStack Start with file routes in `src/routes/`, following NYP Tech as the reference. Every address, the page metadata, and the `localStorage` keys stay the same.
- **Interface**: Keep React Bootstrap and Bootstrap. Moving to shadcn/ui and Tailwind CSS would redesign a finished app for no gain to players.
- **Styles**: Import Bootstrap's compiled stylesheet, because the Sass bundle had no overrides. Inter comes from `@fontsource-variable/inter` instead of `next/font`.
- **Statuses**: TanStack Start renders pages for every method and redirects a trailing slash with 307. [`src/lib/http.server.ts`](../../src/lib/http.server.ts) keeps the 405 and 308 that Vinext sent.
- **Deployment**: `Website.Vite` replaces `Website.Vinext`. Both declare the same Worker, so the `App` logical ID and the `fakerspotter-app` name stay, and the Worker updates in place.

### Cache Namespace

Vinext also created a KV namespace, `AppIsrCache`, which production protects. Alchemy refuses a plan that drops a protected resource, so removing it in the same deployment would fail. The stack declares it once without protection, in production only. The first deployment lifts the protection, and the next one can delete it:

1. Deploy this change. The plan updates `App` and leaves `AppIsrCache` as it is.
2. Delete the `AppIsrCache` line from [`alchemy.run.ts`](../../alchemy.run.ts) and deploy again. The plan deletes the namespace, which held only rendered pages.

## Consequences

- The app shares its structure and tooling with the other TanStack Start apps.
- `just install` generates `src/routeTree.gen.ts`, which is not committed.
- Pages render on every request instead of coming from a cache. They read no data, so this costs little.
- Rolling back means reverting this change and deploying before step 2. After it, Vinext gets a new, empty namespace.
