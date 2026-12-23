import { expect, test } from "bun:test";

import { awardFor, nextAwardFor } from "#/lib/awards";

test("scores at award boundaries receive the intended award", () => {
  expect(awardFor(1000).title).toBe("Cyberwellness Arcane Champion");
  expect(awardFor(999).title).toBe("Cyberwellness Champion");
  expect(awardFor(800).title).toBe("Cyberwellness Champion");
  expect(awardFor(799).title).toBe("Cyberwellness Master");
  expect(awardFor(600).title).toBe("Cyberwellness Master");
  expect(awardFor(599).title).toBe("Cyberwellness Apprentice");
  expect(awardFor(400).title).toBe("Cyberwellness Apprentice");
  expect(awardFor(399).title).toBe("Cyberwellness Novice");
});

test("the next award is the closest one above the score", () => {
  expect(nextAwardFor(0)?.minimum).toBe(400);
  expect(nextAwardFor(400)?.minimum).toBe(600);
  expect(nextAwardFor(999)?.minimum).toBe(1000);
  expect(nextAwardFor(1000)).toBeUndefined();
});
