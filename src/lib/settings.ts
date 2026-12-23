import type { RoomNumber } from "#/lib/rooms";

// Browsers can refuse storage, such as when a player blocks site data. Progress then lasts until the page closes.
const unsaved = new Map<string, string>();

function read(key: string) {
  try {
    return unsaved.get(key) ?? localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
    unsaved.delete(key);
  } catch {
    unsaved.set(key, value);
  }
}

const roomKey = (number: RoomNumber) => `room${number}finished`;

const settings = {
  get score() {
    return Math.max(0, Number.parseInt(read("score") ?? "", 10) || 0);
  },
  /** The first room left to play, or undefined once all are complete. */
  get nextRoom() {
    return ([1, 2, 3] as const).find((number) => !settings.isCompleted(number));
  },
  isCompleted(number: RoomNumber) {
    return read(roomKey(number)) === "true";
  },
  /** Adds the points once, even when the same room was also open in another tab. */
  completeRoom(number: RoomNumber, points: number) {
    if (settings.isCompleted(number)) return;
    write("score", (settings.score + points).toString());
    write(roomKey(number), "true");
  },
  reset() {
    write("score", "0");
    for (const number of [1, 2, 3] as const) write(roomKey(number), "false");
  },
};

export default settings;
