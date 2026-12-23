import { Link, useHydrated } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import type { SWRResponse } from "swr";

import LoadError from "#/components/load-error";
import Loading from "#/components/loading";
import RoomClosed from "#/components/room-closed";
import RoomTrail from "#/components/room-trail";
import StatusPage from "#/components/status-page";
import { useTips } from "#/lib/database";
import { focusOnMount } from "#/lib/focus";
import { nextStep } from "#/lib/progress";
import { answerQuestion, nextQuestion, type RoomDetails, startRoom } from "#/lib/rooms";
import settings from "#/lib/settings";
import { pickRandom } from "#/lib/utilities";

type RoomProps<Question> = {
  room: RoomDetails;
  source: SWRResponse<Question[]>;
  /** The answers a player can pick. The first one means that the question is true. */
  answers: [string, string];
  isTrue: (question: Question) => boolean;
  textOf: (question: Question) => string;
  /** Tells the player why, once they have answered. */
  explanationOf?: (question: Question) => string | undefined;
  /** What a question shows below its text. */
  children?: (question: Question) => React.ReactNode;
};

export default function Room<Question>(props: RoomProps<Question>) {
  const hydrated = useHydrated();
  const { data: questions, error, isValidating, mutate } = props.source;

  if (!hydrated) return <Loading />;
  if ((error && !questions) || questions?.length === 0)
    return <LoadError pending={isValidating} onRetry={() => void mutate()} />;
  if (!questions) return <Loading />;

  return <Game {...props} questions={questions} />;
}

function Game<Question>({
  room: details,
  questions,
  answers,
  isTrue,
  textOf,
  explanationOf,
  children,
}: RoomProps<Question> & { questions: Question[] }) {
  const { number } = details;
  // Finishing the room completes it, so whether it can be played is only decided when the page opens.
  const [closed] = useState(() => {
    if (settings.isCompleted(number)) return "completed";
    if (number !== settings.nextRoom) return "locked";
  });
  const [room, setRoom] = useState(() => startRoom(details, questions));
  const [round, setRound] = useState(1);
  const [leaving, setLeaving] = useState(false);

  const { data: tips } = useTips();
  const tip = useMemo(() => (tips ? pickRandom(tips) : undefined), [tips]);

  if (closed === "completed")
    return <RoomClosed title={`Room ${number} Complete`}>You have already completed this room.</RoomClosed>;
  if (closed === "locked")
    return <RoomClosed title={`Room ${number} Is Locked`}>Complete the earlier rooms to open this one.</RoomClosed>;

  if (leaving) {
    const step = nextStep();
    return (
      <StatusPage
        focusTitle
        title={`Room ${number} Complete`}
        action={
          <Link className={"btn btn-primary btn-lg"} to={step.to}>
            {step.label}
          </Link>
        }
      >
        <p>
          {room.count < details.questions && "The room ended because its points fell below 100. "}
          You kept <strong>{room.points}</strong> of {details.points} points. Your total score is{" "}
          <strong>{settings.score}</strong>.
        </p>
        <RoomTrail hydrated className={"justify-content-center fs-6"} />
      </StatusPage>
    );
  }

  const { question, result } = room;
  const answer = isTrue(question) ? answers[0] : answers[1];
  const explanation = explanationOf?.(question);

  const answerHandler = (picked: string) => {
    const answered = answerQuestion(details, room, picked === answer);
    if (answered.finished) settings.completeRoom(number, answered.points);
    setRoom(answered);
  };

  const nextHandler = () => {
    if (room.finished) {
      setLeaving(true);
      return;
    }
    setRoom(nextQuestion(room, questions));
    setRound(round + 1);
  };

  return (
    <main>
      <h1 className={"h2 fw-bold mb-3"}>
        Room {number}: {details.title}
      </h1>
      <div className={"meter d-flex gap-1 mb-2"} aria-hidden>
        {Array.from({ length: details.questions }, (_, index) => (
          <span key={index} className={index < room.count ? "filled" : undefined} />
        ))}
      </div>
      <div className={"d-flex flex-wrap justify-content-between column-gap-3 mb-4 text-body-secondary"}>
        <span>
          {room.count} of {details.questions} correct
        </span>
        <span>
          {room.points} of {details.points} points
        </span>
      </div>
      <div
        className={"card mt-5"}
        // Holding Enter or Space would otherwise answer and skip questions unread.
        onKeyDown={(event) => event.repeat && (event.key === "Enter" || event.key === " ") && event.preventDefault()}
      >
        {result && (
          <div className={`stamp ${isTrue(question) ? "stamp-true" : ""}`} aria-hidden>
            {answer}
          </div>
        )}
        <div className={"card-body p-4"}>
          <h2
            key={round}
            className={`question ${result ? "" : "question-open "}h3 fw-bold mb-3`}
            ref={round > 1 ? focusOnMount : undefined}
            tabIndex={-1}
          >
            {textOf(question)}
          </h2>
          {children?.(question)}
          <div role="status">
            {result && (
              <div className={"border-top pt-3 mb-3"}>
                <p className={"fs-5 mb-1"}>
                  <strong className={result.correct ? "text-success" : "text-primary"}>
                    {result.correct ? "Correct." : "Not quite."}
                  </strong>{" "}
                  The answer is <strong>{answer}</strong>.
                  {result.lost > 0 && ` You lost ${result.lost} ${result.lost === 1 ? "point" : "points"}.`}
                </p>
                {explanation && <p className={"mb-0"}>{explanation}</p>}
              </div>
            )}
          </div>
          {result ? (
            <button type="button" className={"btn btn-primary btn-lg w-100"} ref={focusOnMount} onClick={nextHandler}>
              {room.finished ? "Finish Room" : "Next Question"}
            </button>
          ) : (
            <div className={"d-flex gap-2"}>
              {answers.map((label) => (
                <button
                  key={label}
                  type="button"
                  className={"btn btn-dark btn-lg w-50"}
                  onClick={() => answerHandler(label)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {tip && (
        <p className={"mt-4 mb-0 text-body-secondary"}>
          <strong>Tip</strong>: {tip}
        </p>
      )}
    </main>
  );
}
