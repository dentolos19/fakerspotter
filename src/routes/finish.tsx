import { createFileRoute, Link, useHydrated, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Modal } from "react-bootstrap";

import Loading from "#/components/loading";
import RoomClosed from "#/components/room-closed";
import { awardFor } from "#/lib/awards";
import settings from "#/lib/settings";

export const Route = createFileRoute("/finish")({ component: Page });

function Page() {
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const [confirming, setConfirming] = useState(false);

  if (!hydrated) return <Loading />;

  if (!(settings.isRoom1Completed && settings.isRoom2Completed && settings.isRoom3Completed)) {
    return <RoomClosed title="Finish">Please complete all rooms.</RoomClosed>;
  }

  const currentScore = settings.score;
  const award = awardFor(currentScore);

  const resetHandler = () => {
    settings.score = 0;
    settings.isRoom1Completed = false;
    settings.isRoom2Completed = false;
    settings.isRoom3Completed = false;
    void navigate({ to: "/" });
  };

  return (
    <main className={"d-flex flex-column align-items-center"}>
      <h1>Congratulations!</h1>
      <div className={"d-flex flex-column align-items-center"}>
        <img alt={award.title} src={award.image} width={256} height={256} />
        <h2 className={currentScore >= 1000 ? "h5 mt-4" : "h5"}>{award.title}</h2>
      </div>
      <p>
        {"You've"} scored {currentScore} points!
      </p>
      <div className={"btn-group"}>
        <button type="button" className={"btn btn-danger"} onClick={() => setConfirming(true)}>
          Reset
        </button>
        <Link className={"btn btn-secondary"} to={"/"} activeOptions={{ exact: true }}>
          Back
        </Link>
      </div>
      <Modal centered show={confirming} onHide={() => setConfirming(false)} aria-labelledby="reset-title">
        <Modal.Header>
          <Modal.Title as="h2" className={"h5"} id="reset-title">
            Reset Progress?
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>This clears your score and completed rooms on this device.</Modal.Body>
        <Modal.Footer>
          <button type="button" className={"btn btn-secondary"} onClick={() => setConfirming(false)}>
            Cancel
          </button>
          <button type="button" className={"btn btn-danger"} onClick={resetHandler}>
            Reset
          </button>
        </Modal.Footer>
      </Modal>
    </main>
  );
}
