import { createFileRoute } from "@tanstack/react-router";

import Room from "#/components/room";
import { useNewsQuestions } from "#/lib/database";
import { ROOMS } from "#/lib/rooms";

export const Route = createFileRoute("/room/3")({
  head: () => ({ meta: [{ title: "Room 3 | Faker Spotter" }] }),
  component: Page,
});

function Page() {
  return (
    <Room
      room={ROOMS[3]}
      source={useNewsQuestions()}
      answers={["Real", "Fake"]}
      isTrue={(question) => !question.isFake}
      textOf={(question) => question.headline}
      explanationOf={(question) => question.explanation}
    >
      {(question) => (
        <>
          {/* The key removes the previous photo at once, so it never sits under the next headline while loading. */}
          <div className={"ratio ratio-16x9 bg-body-tertiary rounded overflow-hidden mb-3"}>
            <img
              key={question.imageUrl}
              className={"object-fit-contain"}
              alt={question.imageAlt}
              src={question.imageUrl}
            />
          </div>
          <p style={{ whiteSpace: "pre-line" }}>{question.background}</p>
        </>
      )}
    </Room>
  );
}
