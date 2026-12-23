import { afterEach, expect, spyOn, test } from "bun:test";

import { answerQuestion, nextQuestion, ROOMS, scoreAnswer, startRoom } from "#/lib/rooms";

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

const questions = ["a", "b", "c", "d"];

test("a room shows every question before one returns, and never the same one twice in a row", () => {
  random.mockRestore();
  let room = startRoom(rules, questions);
  const shown = [room.question];
  for (let index = 1; index < 400; index++) {
    room = nextQuestion(room, questions);
    shown.push(room.question);
  }
  expect(new Set(shown.slice(0, questions.length)).size).toBe(questions.length);
  for (let index = 1; index < shown.length; index++) expect(shown[index]).not.toBe(shown[index - 1]);
});

test("a room with one question repeats it instead of failing", () => {
  expect(nextQuestion(startRoom(rules, ["a"]), ["a"]).question).toBe("a");
});

test("an answer keeps its question on screen until the player moves on", () => {
  const answered = answerQuestion(rules, startRoom(rules, questions), true);
  expect(answered).toMatchObject({ count: 1, finished: false, points: 300, result: { correct: true, lost: 0 } });
  const next = nextQuestion(answered, questions);
  expect(next).toMatchObject({ count: 1, points: 300, result: undefined });
  expect(next.question).not.toBe(answered.question);
});

test("a second answer to the same question changes nothing", () => {
  const answered = answerQuestion(rules, startRoom(rules, questions), true);
  expect(answerQuestion(rules, answered, true)).toBe(answered);
});

test("a wrong answer reports the points it cost", () => {
  const room = startRoom(rules, questions);
  const answered = answerQuestion(rules, { ...room, points: 159 }, false);
  expect(answered.result?.correct).toBe(false);
  expect(answered.result?.lost).toBe(159 - answered.points);
});

test("every room ends after enough correct answers and keeps its points", () => {
  for (const details of Object.values(ROOMS)) {
    let room = startRoom(details, questions);
    for (let index = 0; index < details.questions; index++) {
      expect(room.finished).toBe(false);
      room = answerQuestion(details, index > 0 ? nextQuestion(room, questions) : room, true);
    }
    expect(room).toMatchObject({ count: details.questions, finished: true, points: details.points });
  }
  expect(Object.values(ROOMS).reduce((total, { points }) => total + points, 0)).toBe(1000);
});
