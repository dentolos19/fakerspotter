import { createFileRoute, Link, useHydrated, useNavigate } from "@tanstack/react-router";

import Loading from "#/components/loading";
import { awardFor } from "#/lib/awards";
import settings from "#/lib/settings";

export const Route = createFileRoute("/finish")({ component: Page });

function Page() {
  const navigate = useNavigate();
  const hydrated = useHydrated();

  if (!hydrated) return <Loading />;

  if (!(settings.isRoom1Completed && settings.isRoom2Completed && settings.isRoom3Completed)) {
    return <div className={"alert alert-danger"}>Please complete all rooms.</div>;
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
        <h5 className={currentScore >= 1000 ? "mt-4" : undefined}>{award.title}</h5>
      </div>
      <p>
        {"You've"} scored {currentScore} points!
      </p>
      <div className={"btn-group"}>
        <button className={"btn btn-danger"} onClick={resetHandler}>
          Reset
        </button>
        <Link className={"btn btn-secondary"} to={"/"} activeOptions={{ exact: true }}>
          Back
        </Link>
      </div>
    </main>
  );
}
