import { createFileRoute } from "@tanstack/react-router";
import useSWR from "swr";

import { fetchJson } from "#/lib/client";
import { ROOMS } from "#/lib/rooms";
import { publicHead } from "#/lib/seo";

import Room from "./-components/room";

type Headline = {
  headline: string;
  background: string;
  isFake: boolean;
};

// TODO: Add the questions with several headlines in `public/database/headlines-multiple.json`.

export const Route = createFileRoute("/room/2")({
  component: Page,
  head: () =>
    publicHead(
      "/room/2",
      "Room 2: Fake Headlines",
      "Pick out the fake headlines to escape the second Faker Spotter room.",
    ),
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
