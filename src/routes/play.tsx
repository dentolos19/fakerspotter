import { createFileRoute, Link } from "@tanstack/react-router";
import useSWR from "swr";

import AwardList from "#/components/award-list";
import LoadError from "#/components/load-error";
import Loading from "#/components/loading";
import PageText from "#/components/page-text";
import { fetchText } from "#/lib/client";
import { nextStep } from "#/lib/progress";
import { ROOMS } from "#/lib/rooms";
import { publicHead } from "#/lib/seo";
import settings from "#/lib/settings";

export const Route = createFileRoute("/play")({
  component: Page,
  head: () =>
    publicHead("/play", "How to Play", "How the three Faker Spotter escape rooms work and how you earn points."),
});

function Page() {
  const { data: text, error, isValidating, mutate } = useSWR("/assets/intro.md", fetchText);
  if (error && text === undefined) return <LoadError pending={isValidating} onRetry={() => void mutate()} />;
  if (text === undefined) return <Loading />;

  const step = nextStep();

  return (
    <main>
      <h1 className={"fw-bold mb-3"}>How to Play</h1>
      <PageText>{text}</PageText>
      <div className={"d-flex flex-wrap gap-2 mt-4"}>
        <Link className={"btn btn-primary btn-lg px-4"} to={step.to}>
          {step.label}
        </Link>
        <Link className={"btn btn-outline-secondary btn-lg"} to={"/"} activeOptions={{ exact: true }}>
          Home
        </Link>
      </div>

      <h2 className={"h4 fw-bold mt-5 mb-3"}>Escape Rooms</h2>
      <ol className={"list-group"}>
        {Object.values(ROOMS).map((room) => (
          <li key={room.number} className={"list-group-item d-flex align-items-center gap-3 py-3"}>
            <span className={"room-number fs-3 fw-bold lh-1 text-primary"}>{room.number}</span>
            <div className={"flex-grow-1"}>
              <h3 className={"h6 fw-bold mb-1"}>{room.title}</h3>
              <div className={"small text-body-secondary"}>
                {room.questions} correct, up to {room.points} points
              </div>
            </div>
            <RoomStatus number={room.number} />
          </li>
        ))}
      </ol>

      <h2 className={"h4 fw-bold mt-5 mb-3"}>End Awards</h2>
      <AwardList />
    </main>
  );
}

function RoomStatus({ number }: { number: keyof typeof ROOMS }) {
  if (settings.isCompleted(number))
    return <span className={"small fw-semibold text-success text-nowrap"}>Completed</span>;
  if (number === settings.nextRoom)
    return (
      <span className={"small fw-semibold text-nowrap"}>{settings.attempt(number) ? "In Progress" : "Up Next"}</span>
    );
  return <span className={"small text-body-secondary text-nowrap"}>Locked</span>;
}
