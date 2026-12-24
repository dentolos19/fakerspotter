import { afterEach, expect, test } from "bun:test";

import { nextStep, resumeStep } from "#/lib/progress";
import settings from "#/lib/settings";

// Without browser storage, progress stays in memory, which every test file shares.
afterEach(() => settings.reset());

test("a new player reads the rules, then starts Room 1", () => {
  expect(resumeStep()).toEqual({ label: "Play", to: "/play" });
  expect(nextStep()).toEqual({ label: "Start", to: "/room/1" });
});

test("a returning player goes straight to the room they left", () => {
  settings.saveAttempt(1, { count: 1, missed: [], points: 300, question: "a", seen: ["a"] });
  expect(resumeStep()).toEqual({ label: "Continue Room 1", to: "/room/1" });
});

test("a player between rooms goes to the next one, and then to the award", () => {
  settings.completeRoom(1, 300);
  expect(resumeStep()).toEqual({ label: "Continue to Room 2", to: "/room/2" });
  settings.completeRoom(2, 200);
  settings.completeRoom(3, 500);
  expect(resumeStep()).toEqual({ label: "See Your Award", to: "/finish" });
});
