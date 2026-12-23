import { createFileRoute, useHydrated, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import LoadError from "#/components/load-error";
import Loading from "#/components/loading";
import RoomClosed from "#/components/room-closed";
import RoomContainer from "#/components/room-container";
import { type ClosedHeadlineDocument, useClosedHeadlineQuestions } from "#/lib/database";
import { scoreAnswer } from "#/lib/rooms";
import settings from "#/lib/settings";
import { pickRandom } from "#/lib/utilities";

// TODO: add multiple headline questions

const RULES = { maxPenalty: 40, points: 200, questions: 5 };

export const Route = createFileRoute("/room/2")({ component: Page });

function Page() {
  const navigate = useNavigate();
  const hydrated = useHydrated();

  const [question, setQuestion] = useState<ClosedHeadlineDocument>();
  const [currentCount, setCurrentCount] = useState(0);
  const [currentPoints, setCurrentPoints] = useState(RULES.points);

  const { data: questions, error, isValidating, mutate } = useClosedHeadlineQuestions();
  const initialQuestion = useMemo(() => (questions ? pickRandom(questions) : undefined), [questions]);
  const currentQuestion = question ?? initialQuestion;

  if (!hydrated) return <Loading />;
  if ((error && !questions) || questions?.length === 0)
    return <LoadError pending={isValidating} onRetry={() => void mutate()} />;
  if (!currentQuestion || !questions) return <Loading />;

  if (settings.isRoom2Completed) {
    return <RoomClosed title="Room 2">You have already completed this room.</RoomClosed>;
  }

  if (!settings.isRoom1Completed) {
    return <RoomClosed title="Room 2">Please complete the previous room.</RoomClosed>;
  }

  const currentScore = settings.score;

  const answerHandler = (answeredFake: boolean) => {
    if (settings.isRoom2Completed) return;
    const correct = currentQuestion.isFake === answeredFake;
    const next = scoreAnswer(RULES, { count: currentCount, points: currentPoints }, correct);

    if (next.finished) {
      settings.score += next.points;
      settings.isRoom2Completed = true;
      void navigate({ to: "/room/3" });
      return;
    }

    setCurrentCount(next.count);
    setCurrentPoints(next.points);
    setQuestion(pickRandom(questions));
  };

  return (
    <RoomContainer
      title={`Room 2: Spot the fake headline! (${currentCount}/${RULES.questions}) | ${RULES.points} room points → ${currentPoints} current points | ${currentScore} total score`}
    >
      <h2 className={"h5"}>{currentQuestion.headline}</h2>
      <div className={"btn-group"}>
        <button
          type="button"
          className={"btn btn-primary"}
          onClick={() => {
            answerHandler(false);
          }}
        >
          True
        </button>
        <button
          type="button"
          className={"btn btn-secondary"}
          onClick={() => {
            answerHandler(true);
          }}
        >
          False
        </button>
      </div>
    </RoomContainer>
  );
}
