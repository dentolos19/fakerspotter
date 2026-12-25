import { afterAll, beforeEach, expect, test } from "bun:test";

import settings from "#/lib/settings";

const items = new Map<string, string>();
let blocked = false;
const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (key: string) => {
      if (blocked) throw new Error("SecurityError");
      return items.get(key) ?? null;
    },
    removeItem: (key: string) => {
      if (blocked) throw new Error("SecurityError");
      items.delete(key);
    },
    setItem: (key: string, value: string) => {
      if (blocked) throw new Error("SecurityError");
      items.set(key, value);
    },
  },
});

beforeEach(() => {
  items.clear();
  blocked = false;
});

afterAll(() => {
  if (original) Object.defineProperty(globalThis, "localStorage", original);
  else Reflect.deleteProperty(globalThis, "localStorage");
});

test("a new player starts with nothing", () => {
  expect(settings.score).toBe(0);
  expect(settings.isCompleted(1)).toBe(false);
  expect(settings.nextRoom).toBe(1);
});

// Players keep their progress only while these keys stay the same.
test("progress is stored under the published keys", () => {
  settings.completeRoom(1, 250);
  settings.completeRoom(2, 200);
  expect(Object.fromEntries(items)).toEqual({
    "fakerspotter.room1.finished": "true",
    "fakerspotter.room2.finished": "true",
    "fakerspotter.score": "450",
  });
  expect(settings.score).toBe(450);
  expect(settings.nextRoom).toBe(3);
});

test("a completed room adds its points only once", () => {
  settings.completeRoom(1, 250);
  settings.completeRoom(1, 300);
  expect(settings.score).toBe(250);
});

test("a reset returns to the first room with no score", () => {
  for (const number of [1, 2, 3] as const) settings.completeRoom(number, 100);
  expect(settings.nextRoom).toBeUndefined();
  settings.reset();
  expect(settings.score).toBe(0);
  expect(settings.nextRoom).toBe(1);
});

test("an unreadable or negative score counts as zero", () => {
  items.set("fakerspotter.score", "undefined");
  expect(settings.score).toBe(0);
  items.set("fakerspotter.score", "-50");
  expect(settings.score).toBe(0);
});

test("a player can still play when the browser blocks storage", () => {
  blocked = true;
  expect(settings.nextRoom).toBe(1);
  settings.completeRoom(1, 250);
  expect(settings.score).toBe(250);
  expect(settings.nextRoom).toBe(2);
  blocked = false;
  settings.reset();
});

const attempt = { count: 1, missed: [], points: 300, question: "a", result: undefined, seen: ["a"] };

test("a room in progress is kept until it is finished or reset", () => {
  settings.saveAttempt(1, attempt);
  expect(settings.attempt(1)).toMatchObject({ count: 1, question: "a" });
  settings.completeRoom(1, 250);
  expect(settings.attempt(1)).toBeUndefined();
  // The same room, still open in another tab.
  settings.saveAttempt(1, attempt);
  expect(settings.attempt(1)).toBeUndefined();

  settings.saveAttempt(2, attempt);
  settings.reset();
  expect(settings.attempt(2)).toBeUndefined();
});

test("an unreadable room in progress is ignored", () => {
  for (const value of ["{", "null", "5"]) {
    items.set("fakerspotter.room1.attempt", value);
    expect(settings.attempt(1)).toBeUndefined();
  }
});

test("a room in progress lasts until the page closes when the browser blocks storage", () => {
  blocked = true;
  settings.saveAttempt(1, attempt);
  expect(settings.attempt(1)).toMatchObject({ count: 1 });
  settings.completeRoom(1, 250);
  expect(settings.attempt(1)).toBeUndefined();
  blocked = false;
  settings.reset();
});
