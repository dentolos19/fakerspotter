import { createFileRoute } from "@tanstack/react-router";

import Room from "#/components/room";
import { useClosedHeadlineQuestions } from "#/lib/database";
import { ROOMS } from "#/lib/rooms";

// TODO: add multiple headline questions

export const Route = createFileRoute("/room/2")({
  head: () => ({ meta: [{ title: "Room 2 | Faker Spotter" }] }),
  component: Page,
});

function Page() {
  return (
    <Room
      room={ROOMS[2]}
      source={useClosedHeadlineQuestions()}
      answers={["True", "False"]}
      isTrue={(question) => !question.isFake}
      textOf={(question) => question.headline}
      explanationOf={(question) => question.background}
    />
  );
}
