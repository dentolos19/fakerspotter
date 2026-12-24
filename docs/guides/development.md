# Local Development

`just start` runs the Worker on this machine and creates nothing in Cloudflare. It needs no credentials. Clear the site's storage in the browser to start a new game.

`src/routeTree.gen.ts` is written by the running server. `bun x tsr generate` writes it without one.

## Content

- Questions are in `public/database/`, and page text is in `public/assets/`.
- Word Room 1 facts so they stay true over time, and check them against a reliable source. Avoid current office holders and records.
- Every item in `news.json` needs an `imageAlt` that describes the photo without giving away the answer. Add an `explanation` only when a fact check or official source supports it.
- A room in progress is stored by the text of its questions, so changing a question that a player has seen starts that room again.
