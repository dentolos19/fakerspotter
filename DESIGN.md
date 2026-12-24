# Design System

## Framework

- The UI uses Bootstrap 5 with React Bootstrap for interactive components such as the confirmation modal.
- Markdown content renders with `react-markdown` through [`src/components/page-text.tsx`](src/components/page-text.tsx).

## Character

The logo is a newspaper with a FAKE stamp, and the interface borrows both. Pages are quiet paper, and the stamp is the one loud element: it lands on a question once the player answers. Do not use it for decoration elsewhere, other than the 404 page.

## Styling

- [`src/styles.css`](src/styles.css) imports the compiled Bootstrap stylesheet and sets the theme through Bootstrap's CSS variables. Custom classes exist only for what Bootstrap lacks, such as `stamp` and `meter`.
- Style everything else with Bootstrap utility and component classes, such as `card`, `list-group`, `btn`, and `d-flex`.

## Tokens

- **Crimson** (`#d80054`, `primary`): The stamp, the main action, and progress.
- **Slate** (`#3b434d`, `btn-dark`): Answers.
- **Blue** (`#1f5fa0`): Links, focus rings, and the stamp for a true answer.
- **Paper** (`#f5f8fd`): The page background. Cards, lists, and the navigation bar are white with a pale blue border.
- **Green** (`#146c43`, `success`): Correct answers and completed rooms. Darker than Bootstrap's default so it meets the contrast minimum on both white and paper.
- The body font is Inter, self-hosted through `@fontsource-variable/inter` and preloaded in [`src/routes/__root.tsx`](src/routes/__root.tsx). Titles use `fw-bold`.
- Spacing uses Bootstrap defaults.

## Layout

- The root layout is a flex column at least as tall as the screen, with the navigation bar above a padded Bootstrap `container`. Its `page` class keeps every page in one readable 45rem column, except the home page's wider `cover`.
- Pages to read or play start at the top. Short pages, such as Home, Finish, and status pages, are centered with `my-auto`.
- [`src/components/navigation-bar.tsx`](src/components/navigation-bar.tsx) shows the icon and name as the brand, with an About link. It has no menu button because one link always fits.
- Room pages use [`src/routes/room/-components/room.tsx`](src/routes/room/-components/room.tsx): the title, a meter with one step per question, the points, a card with the question, and a tip below it.

## Components

- Answer choices are two large `btn-dark` buttons of equal width. They share one color, so neither looks like the right answer.
- After an answer, the result takes the place of the buttons in the same card. It says in words whether the answer was correct, so color is never the only sign. The stamp shows the right answer, not the player's, and hangs off the card's edge so it never covers the question.
- A page has one `btn-primary` action. Secondary actions use `btn-outline-secondary`.
- Points are the stake in a room, so the number left is bold. It turns crimson with a one-line warning when a wrong answer could end the room. The line always takes up space, so the card does not move.
- The end of a room lists missed questions below the next step, so reading them is optional.
- The finish page shows the five awards as steps under a `meter`, with those still to earn faded.
- [`src/components/room-trail.tsx`](src/components/room-trail.tsx) shows the three rooms with a check on each complete one.
- Errors and blocked states use [`src/components/status-page.tsx`](src/components/status-page.tsx): a centered title, one sentence, and the next step. [`src/components/load-error.tsx`](src/components/load-error.tsx) offers Try Again, and [`src/components/room-closed.tsx`](src/components/room-closed.tsx) offers the player's next step.
- Actions that delete progress ask for confirmation in a React Bootstrap `Modal`.
- News photos sit in a fixed 16:9 frame with `object-fit-contain`, so the page does not move while they load and nothing is cropped.
- Award images are SVG files in `public/assets/`. Lists and the finish page show only the crown through `AwardMark` (`award-mark`), hiding the baked-in title text.

## Accessibility

- Every page has one visible `h1` and its own document title.
- Buttons and navigation links are at least 44 px tall on small or touch screens.
- When a control disappears after use, focus moves to what replaced it: Next Question after an answer, then the new question.
- The stamp's motion is off with reduced motion.
