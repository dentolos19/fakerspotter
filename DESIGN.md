# Design System

## Framework

- The UI uses Bootstrap 5 with React Bootstrap for interactive components such as the navigation bar.
- Markdown content renders with `react-markdown`.

## Styling

- [`src/styles.css`](src/styles.css) imports the compiled Bootstrap stylesheet, sets the body font, and makes buttons 40 px tall on small screens for touch.
- Style elements with Bootstrap utility and component classes, such as `card`, `alert`, `btn-group`, and `d-flex`, instead of custom CSS.

## Tokens

- Colors, spacing, and radius use Bootstrap defaults.
- The body font is Inter, self-hosted through `@fontsource-variable/inter` and preloaded in [`src/routes/__root.tsx`](src/routes/__root.tsx).

## Layout

- The root layout is a full-height flex column with the navigation bar above a padded Bootstrap `container`.
- [`src/components/navigation-bar.tsx`](src/components/navigation-bar.tsx) shows the icon and name as the brand, with an About link that collapses on small screens.
- Room pages use [`src/components/room-container.tsx`](src/components/room-container.tsx), which shows a tip alert above a card whose header holds the room title and score.

## Components

- Answer choices are Bootstrap buttons in a `btn-group`.
- Errors and blocked states use `alert alert-danger` with one button for the next step: [`src/components/load-error.tsx`](src/components/load-error.tsx) offers Try Again, and [`src/components/room-closed.tsx`](src/components/room-closed.tsx) offers Play.
- Actions that delete progress ask for confirmation in a React Bootstrap `Modal`.
- Every page has one `h1`. Pages without a visible title use `visually-hidden`.
- Award images are SVG files in `public/assets/`.
