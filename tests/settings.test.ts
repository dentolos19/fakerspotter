import { afterAll, beforeEach, expect, test } from "bun:test";

import settings from "#/lib/settings";

const items = new Map<string, string>();
const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => items.set(key, value),
  },
});

beforeEach(() => {
  items.clear();
});

afterAll(() => {
  if (original) Object.defineProperty(globalThis, "localStorage", original);
  else Reflect.deleteProperty(globalThis, "localStorage");
});

test("a new player starts with nothing", () => {
  expect(settings.score).toBe(0);
  expect(settings.isRoom1Completed).toBe(false);
});

// Players keep their progress only while these keys stay the same.
test("progress is stored under the published keys", () => {
  settings.score = 450;
  settings.isRoom1Completed = true;
  settings.isRoom2Completed = true;
  settings.isRoom3Completed = false;
  expect(Object.fromEntries(items)).toEqual({
    room1finished: "true",
    room2finished: "true",
    room3finished: "false",
    score: "450",
  });
  expect(settings.score).toBe(450);
  expect(settings.isRoom2Completed).toBe(true);
});

test("an unreadable score counts as zero", () => {
  items.set("score", "undefined");
  expect(settings.score).toBe(0);
});
