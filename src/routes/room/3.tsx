import { createFileRoute, useHydrated, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import LoadError from "#/components/load-error";
import Loading from "#/components/loading";
import RoomClosed from "#/components/room-closed";
import RoomContainer from "#/components/room-container";
import { type NewsDocument, useNewsQuestions } from "#/lib/database";
import { scoreAnswer } from "#/lib/rooms";
import settings from "#/lib/settings";
import { pickRandom } from "#/lib/utilities";

const RULES = { maxPenalty: 100, points: 500, questions: 5 };

export const Route = createFileRoute("/room/3")({ component: Page });

function Page() {
  const navigate = useNavigate();
  const hydrated = useHydrated();

  const [question, setQuestion] = useState<NewsDocument>();
  const [currentCount, setCurrentCount] = useState(0);
  const [currentPoints, setCurrentPoints] = useState(RULES.points);

  const { data: questions, error, isValidating, mutate } = useNewsQuestions();
  const initialQuestion = useMemo(() => (questions ? pickRandom(questions) : undefined), [questions]);
  const currentQuestion = question ?? initialQuestion;

  if (!hydrated) return <Loading />;
  if ((error && !questions) || questions?.length === 0)
    return <LoadError pending={isValidating} onRetry={() => void mutate()} />;
  if (!currentQuestion || !questions) return <Loading />;

  if (settings.isRoom3Completed) {
    return <RoomClosed title="Room 3">You have already completed this room.</RoomClosed>;
  }

  if (!(settings.isRoom1Completed && settings.isRoom2Completed)) {
    return <RoomClosed title="Room 3">Please complete the previous room(s).</RoomClosed>;
  }

  const currentScore = settings.score;

  const answerHandler = (answeredFake: boolean) => {
    if (settings.isRoom3Completed) return;
    const correct = currentQuestion.isFake === answeredFake;
    const next = scoreAnswer(RULES, { count: currentCount, points: currentPoints }, correct);

    if (next.finished) {
      settings.score += next.points;
      settings.isRoom3Completed = true;
      void navigate({ to: "/finish" });
      return;
    }

    setCurrentCount(next.count);
    setCurrentPoints(next.points);
    setQuestion(pickRandom(questions));
  };

  return (
    <RoomContainer
      className={"text-center"}
      title={`Room 3: Spot the fake news! (${currentCount}/${RULES.questions}) | ${RULES.points} room points → ${currentPoints} current points | ${currentScore} total score`}
    >
      <h2 className={"h5"}>{currentQuestion.headline}</h2>
      <img className={"img-fluid my-2 rounded"} alt={"News Image"} src={currentQuestion.imageUrl} />
      <p>{currentQuestion.background}</p>
      <div className={"btn-group"}>
        <button
          type="button"
          className={"btn btn-success"}
          onClick={() => {
            answerHandler(false);
          }}
        >
          Real
        </button>
        <button
          type="button"
          className={"btn btn-danger"}
          onClick={() => {
            answerHandler(true);
          }}
        >
          Fake
        </button>
      </div>
    </RoomContainer>
  );
}
