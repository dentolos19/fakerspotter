import { createFileRoute } from "@tanstack/react-router";
import useSWR from "swr";

import { fetchJson } from "#/lib/client";
import { ROOMS } from "#/lib/rooms";

import Room from "./-components/room";

type Headline = {
  headline: string;
  background: string;
  isFake: boolean;
};

// TODO: Add the questions with several headlines in `public/database/headlines-multiple.json`.

export const Route = createFileRoute("/room/2")({
  head: () => ({ meta: [{ title: "Room 2 | Faker Spotter" }] }),
  component: Page,
});

function Page() {
  return (
    <Room
      room={ROOMS[2]}
      source={useSWR<Headline[]>("/database/headlines-closed.json", fetchJson)}
      answers={["True", "False"]}
      isTrue={(question) => !question.isFake}
      textOf={(question) => question.headline}
      explanationOf={(question) => question.background}
    />
  );
}
