import "#/lib/rename-storage";
import type { RoomNumber, SavedRoom } from "#/lib/rooms";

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

function remove(key: string) {
  unsaved.delete(key);
  try {
    localStorage.removeItem(key);
  } catch {
    // Storage that cannot be used has nothing to remove.
  }
}

const SCORE_KEY = "fakerspotter.score";
const attemptKey = (number: RoomNumber) => `fakerspotter.room${number}.attempt`;
const roomKey = (number: RoomNumber) => `fakerspotter.room${number}.finished`;

const settings = {
  get score() {
    return Math.max(0, Number.parseInt(read(SCORE_KEY) ?? "", 10) || 0);
  },
  /** The first room left to play, or undefined once all are complete. */
  get nextRoom() {
    return ([1, 2, 3] as const).find((number) => !settings.isCompleted(number));
  },
  isCompleted(number: RoomNumber) {
    return read(roomKey(number)) === "true";
  },
  /** The room as the player left it, if they answered a question and have not finished it. */
  attempt(number: RoomNumber): Partial<Record<keyof SavedRoom, unknown>> | undefined {
    try {
      const saved: unknown = JSON.parse(read(attemptKey(number)) ?? "null");
      return typeof saved === "object" && saved !== null ? saved : undefined;
    } catch {
      return undefined;
    }
  },
  saveAttempt(number: RoomNumber, room: SavedRoom) {
    if (!settings.isCompleted(number)) write(attemptKey(number), JSON.stringify(room));
  },
  /** Adds the points once, even when the same room was also open in another tab. */
  completeRoom(number: RoomNumber, points: number) {
    remove(attemptKey(number));
    if (settings.isCompleted(number)) return;
    write(SCORE_KEY, (settings.score + points).toString());
    write(roomKey(number), "true");
  },
  reset() {
    write(SCORE_KEY, "0");
    for (const number of [1, 2, 3] as const) {
      write(roomKey(number), "false");
      remove(attemptKey(number));
    }
  },
};

export default settings;
