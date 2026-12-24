import { createFileRoute, Link, useHydrated, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Modal } from "react-bootstrap";

import { AwardMark, AwardSteps } from "#/components/award-list";
import Loading from "#/components/loading";
import RoomClosed from "#/components/room-closed";
import { awardFor, nextAwardFor } from "#/lib/awards";
import { pageHead } from "#/lib/seo";
import settings from "#/lib/settings";

export const Route = createFileRoute("/finish")({
  component: Page,
  head: () => pageHead("Your Award"),
});

function Page() {
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const [confirming, setConfirming] = useState(false);

  if (!hydrated) return <Loading />;

  if (settings.nextRoom) {
    return <RoomClosed title="No Award Yet">Complete all three rooms to get your award.</RoomClosed>;
  }

  const award = awardFor(settings.score);
  const nextAward = nextAwardFor(settings.score);

  return (
    <main className={"my-auto py-4 text-center"}>
      <h1 className={"display-5 fw-bold mb-4"}>Congratulations!</h1>
      <AwardMark image={award.image} large />
      <h2 className={"h3 fw-bold mt-4"}>{award.title}</h2>
      <p className={"fs-5 mb-1"}>
        You scored <strong>{settings.score}</strong> of 1000 points.
      </p>
      {nextAward && (
        <p className={"text-body-secondary mb-0"}>
          Reach {nextAward.minimum} points to become a {nextAward.title}.
        </p>
      )}
      <AwardSteps score={settings.score} />
      <div className={"d-flex flex-wrap justify-content-center gap-2 mt-5"}>
        <button type="button" className={"btn btn-primary btn-lg"} onClick={() => setConfirming(true)}>
          Play Again
        </button>
        <Link className={"btn btn-outline-secondary btn-lg"} to={"/"} activeOptions={{ exact: true }}>
          Home
        </Link>
      </div>
      <Modal centered show={confirming} onHide={() => setConfirming(false)} aria-labelledby="reset-title">
        <Modal.Header closeButton>
          <Modal.Title as="h2" className={"h5 fw-bold"} id="reset-title">
            Play Again?
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>This clears your score and completed rooms on this device.</Modal.Body>
        <Modal.Footer>
          <button type="button" className={"btn btn-outline-secondary"} onClick={() => setConfirming(false)}>
            Cancel
          </button>
          <button
            type="button"
            className={"btn btn-primary"}
            onClick={() => {
              settings.reset();
              void navigate({ to: "/play" });
            }}
          >
            Clear and Play Again
          </button>
        </Modal.Footer>
      </Modal>
    </main>
  );
}
