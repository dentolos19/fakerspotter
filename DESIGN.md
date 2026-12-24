# Design System

The logo is a newspaper under a magnifying glass that finds a fake, in the crimson of the interface. Pages are quiet paper, and the FAKE stamp is the one loud element: it lands on a question once the player answers. Do not use it for decoration elsewhere, other than the 404 page.

## Styling

- Style with Bootstrap utility and component classes. Add a custom class to [`src/styles.css`](src/styles.css) only for what Bootstrap lacks, such as `stamp` and `meter`.
- Change the theme through Bootstrap's CSS variables in the same file.

## Tokens

- **Crimson** (`primary`): The stamp, the main action, and progress.
- **Slate** (`btn-dark`): Answers.
- **Blue**: Links, focus rings, and the stamp for a true answer.
- **Paper**: The page background. Cards, lists, and the navigation bar are white with a pale blue border.
- **Green** (`success`): Correct answers and completed rooms. It is darker than Bootstrap's default to meet the contrast minimum on both white and paper.

## Layout

- The `page` class keeps every page in one readable column, except the home page's wider `cover`.
- Pages to read or play start at the top. Short pages, such as Home, Finish, and status pages, are centered with `my-auto`.
- The navigation bar has no menu button, because its one link always fits.

## Components

- Answer choices are two large `btn-dark` buttons of equal width. They share one color, so neither looks like the right answer.
- After an answer, the result takes the place of the buttons in the same card. It says in words whether the answer was correct, so color is never the only sign. The stamp shows the right answer, not the player's, and hangs off the card's edge so it never covers the question.
- A page has one `btn-primary` action. Secondary actions use `btn-outline-secondary`.
- The number of points left in a room is bold. It turns crimson with a one-line warning when a wrong answer could end the room. The line always takes up space, so the card does not move.
- The end of a room lists missed questions below the next step, so reading them is optional.
- Errors and blocked states use [`status-page.tsx`](src/components/status-page.tsx): a centered title, one sentence, and the next step.
- Actions that delete progress ask for confirmation in a React Bootstrap `Modal`.
- News photos sit in a fixed 16:9 frame with `object-fit-contain`, so the page does not move while they load and nothing is cropped.
- Show award images through `AwardMark`, which hides the title text baked into the files.

## Accessibility

- Every page has one visible `h1` and its own document title.
- Buttons and navigation links are at least 44 px tall on small or touch screens.
- When a control disappears after use, focus moves to what replaced it: Next Question after an answer, then the new question.
- All motion is off with reduced motion: the stamp, the next question, the progress bar, and the fade between pages.
