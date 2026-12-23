import { generateRandom } from "#/lib/utilities";

export type RoomRules = {
  /** The most points a wrong answer can cost. */
  maxPenalty: number;
  points: number;
  questions: number;
};

/** A room ends once enough answers are correct or its points fall below 100. The points left join the total score. */
export function scoreAnswer(rules: RoomRules, room: { count: number; points: number }, correct: boolean) {
  const count = correct ? room.count + 1 : room.count;
  const points = correct ? room.points : room.points - generateRandom(0, rules.maxPenalty);
  return { count, points, finished: count >= rules.questions || points < 100 };
}
