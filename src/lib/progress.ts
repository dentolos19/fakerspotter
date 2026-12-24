import settings from "#/lib/settings";

const ROOM_PATHS = { 1: "/room/1", 2: "/room/2", 3: "/room/3" } as const;

/** Where the player goes next: the first incomplete room, or the award once every room is complete. */
export function nextStep() {
  const number = settings.nextRoom;
  if (!number) return { label: "See Your Award", to: "/finish" } as const;
  const to = ROOM_PATHS[number];
  if (settings.attempt(number)) return { label: `Continue Room ${number}`, to } as const;
  return { label: number === 1 ? "Start" : `Continue to Room ${number}`, to } as const;
}

/** The next step from outside the game. A new player reads the rules first; a returning one carries on. */
export function resumeStep() {
  const started = settings.nextRoom !== 1 || settings.attempt(1);
  return started ? nextStep() : ({ label: "Play", to: "/play" } as const);
}
