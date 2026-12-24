import { createFileRoute } from "@tanstack/react-router";
import useSWR from "swr";

import { fetchJson } from "#/lib/client";
import { ROOMS } from "#/lib/rooms";
import { publicHead } from "#/lib/seo";

import Room from "./-components/room";

type Statement = {
  statement: string;
  isOpinion: boolean;
};

export const Route = createFileRoute("/room/1")({
  component: Page,
  head: () =>
    publicHead(
      "/room/1",
      "Room 1: Fact or Opinion",
      "Tell facts from opinions to escape the first Faker Spotter room.",
    ),
});

function Page() {
  return (
    <Room
      room={ROOMS[1]}
      source={useSWR<Statement[]>("/database/statements.json", fetchJson)}
      answers={["Fact", "Opinion"]}
      isTrue={(question) => !question.isOpinion}
      textOf={(question) => question.statement}
      explanationOf={(question) =>
        question.isOpinion
          ? "It says what someone thinks or feels, so another person could disagree."
          : "It can be checked and proven, whatever anyone thinks of it."
      }
    />
  );
}
