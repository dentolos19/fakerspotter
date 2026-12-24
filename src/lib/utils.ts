export function pickRandom<T>(list: T[]) {
  return list[Math.floor(Math.random() * list.length)];
}

export function generateRandom(minValue: number, maxValue: number) {
  return Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
}

/** A ref that moves focus to an element when it appears, for when it replaces the control that was just used. */
export const focusOnMount = (element: HTMLElement | null) => element?.focus();
