import { createFileRoute, useHydrated, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import LoadError from "#/components/load-error";
import Loading from "#/components/loading";
import RoomClosed from "#/components/room-closed";
import RoomContainer from "#/components/room-container";
import { type StatementDocument, useStatementQuestions } from "#/lib/database";
import { scoreAnswer } from "#/lib/rooms";
import settings from "#/lib/settings";
import { pickRandom } from "#/lib/utilities";

const RULES = { maxPenalty: 60, points: 300, questions: 10 };

export const Route = createFileRoute("/room/1")({ component: Page });

function Page() {
  const navigate = useNavigate();
  const hydrated = useHydrated();

  const [question, setQuestion] = useState<StatementDocument>();
  const [currentCount, setCurrentCount] = useState(0);
  const [currentPoints, setCurrentPoints] = useState(RULES.points);

  const { data: questions, error, isValidating, mutate } = useStatementQuestions();
  const initialQuestion = useMemo(() => (questions ? pickRandom(questions) : undefined), [questions]);
  const currentQuestion = question ?? initialQuestion;

  if (!hydrated) return <Loading />;
  if ((error && !questions) || questions?.length === 0)
    return <LoadError pending={isValidating} onRetry={() => void mutate()} />;
  if (!currentQuestion || !questions) return <Loading />;

  if (settings.isRoom1Completed) {
    return <RoomClosed title="Room 1">You have already completed this room.</RoomClosed>;
  }

  const currentScore = settings.score;

  const answerHandler = (answeredOpinion: boolean) => {
    if (settings.isRoom1Completed) return;
    const correct = currentQuestion.isOpinion === answeredOpinion;
    const next = scoreAnswer(RULES, { count: currentCount, points: currentPoints }, correct);

    if (next.finished) {
      settings.score += next.points;
      settings.isRoom1Completed = true;
      void navigate({ to: "/room/2" });
      return;
    }

    setCurrentCount(next.count);
    setCurrentPoints(next.points);
    setQuestion(pickRandom(questions));
  };

  return (
    <RoomContainer
      title={`Room 1: Is it a fact or an opinion? (${currentCount}/${RULES.questions}) | ${RULES.points} room points → ${currentPoints} current points | ${currentScore} total score`}
    >
      <h2 className={"h5"}>{currentQuestion.statement}</h2>
      <div className={"btn-group"}>
        <button
          type="button"
          className={"btn btn-primary"}
          onClick={() => {
            answerHandler(false);
          }}
        >
          Fact
        </button>
        <button
          type="button"
          className={"btn btn-secondary"}
          onClick={() => {
            answerHandler(true);
          }}
        >
          Opinion
        </button>
      </div>
    </RoomContainer>
  );
}
