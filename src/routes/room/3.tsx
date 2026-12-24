import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import useSWR from "swr";

import { fetchJson } from "#/lib/client";
import { ROOMS } from "#/lib/rooms";
import { publicHead } from "#/lib/seo";

import Room from "./-components/room";

type News = {
  imageUrl: string;
  imageAlt: string;
  headline: string;
  background: string;
  /** Why the news is real or fake, where a fact check or official source settles it. */
  explanation?: string;
  isFake: boolean;
};

export const Route = createFileRoute("/room/3")({
  component: Page,
  head: () =>
    publicHead(
      "/room/3",
      "Room 3: Fake News",
      "Read whole stories and decide which are fake to escape the last Faker Spotter room.",
    ),
});

function NewsImage({ alt, src }: { alt: string; src: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={"ratio ratio-16x9 bg-body-tertiary rounded overflow-hidden mb-3"}>
      {failed ? (
        <div className={"d-flex flex-column justify-content-center align-items-center text-center p-4"}>
          <span className={"fw-semibold mb-1"}>Image unavailable.</span>
          <span className={"small text-body-secondary"}>{alt}</span>
        </div>
      ) : (
        <img className={"object-fit-contain"} alt={alt} src={src} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

function Page() {
  return (
    <Room
      room={ROOMS[3]}
      source={useSWR<News[]>("/database/news.json", fetchJson)}
      answers={["Real", "Fake"]}
      isTrue={(question) => !question.isFake}
      textOf={(question) => question.headline}
      explanationOf={(question) => question.explanation}
    >
      {(question) => (
        <>
          {/* The key resets both the image element and any failure state before the next photo loads. */}
          <NewsImage key={question.imageUrl} alt={question.imageAlt} src={question.imageUrl} />
          <p style={{ whiteSpace: "pre-line" }}>{question.background}</p>
        </>
      )}
    </Room>
  );
}
