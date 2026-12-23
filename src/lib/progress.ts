import settings from "#/lib/settings";

const ROOM_PATHS = { 1: "/room/1", 2: "/room/2", 3: "/room/3" } as const;

/** Where the player goes next: the first incomplete room, or the award once every room is complete. */
export function nextStep() {
  const number = settings.nextRoom;
  if (!number) return { label: "See Your Award", to: "/finish" } as const;
  return { label: number === 1 ? "Start" : `Continue to Room ${number}`, to: ROOM_PATHS[number] } as const;
}
