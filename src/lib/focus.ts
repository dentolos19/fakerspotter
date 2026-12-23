/** A ref that moves focus to an element when it appears, for when it replaces the control that was just used. */
export const focusOnMount = (element: HTMLElement | null) => element?.focus();
