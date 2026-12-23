import { afterEach, expect, spyOn, test } from "bun:test";

import { scoreAnswer } from "#/lib/rooms";

const rules = { maxPenalty: 60, points: 300, questions: 10 };
const random = spyOn(Math, "random");

afterEach(() => {
  random.mockReset();
});

test("a correct answer counts and keeps the points", () => {
  expect(scoreAnswer(rules, { count: 3, points: 250 }, true)).toEqual({ count: 4, points: 250, finished: false });
});

test("a wrong answer costs at most the penalty and does not count", () => {
  random.mockReturnValue(0);
  expect(scoreAnswer(rules, { count: 3, points: 250 }, false)).toEqual({ count: 3, points: 250, finished: false });
  random.mockReturnValue(0.999);
  expect(scoreAnswer(rules, { count: 3, points: 250 }, false)).toEqual({ count: 3, points: 190, finished: false });
});

test("a room ends at the last correct answer or below 100 points", () => {
  expect(scoreAnswer(rules, { count: 9, points: 120 }, true).finished).toBe(true);
  random.mockReturnValue(0.999);
  expect(scoreAnswer(rules, { count: 0, points: 160 }, false)).toEqual({ count: 0, points: 100, finished: false });
  expect(scoreAnswer(rules, { count: 0, points: 159 }, false)).toEqual({ count: 0, points: 99, finished: true });
});
