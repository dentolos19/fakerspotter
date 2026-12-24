import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";

import RoomTrail from "#/components/room-trail";
import { resumeStep } from "#/lib/progress";
import { homeHead } from "#/lib/seo";

export const Route = createFileRoute("/")({ component: Page, head: homeHead });

function Page() {
  const hydrated = useHydrated();
  const step = hydrated ? resumeStep() : ({ label: "Play", to: "/play" } as const);

  return (
    <main className={"cover my-auto py-4"}>
      <div className={"d-flex flex-column flex-md-row-reverse align-items-md-center justify-content-between gap-4"}>
        <img className={"cover-image h-auto"} alt={""} src={"/icon.png"} width={512} height={512} />
        <div>
          <h1 className={"cover-title mb-3"}>Faker Spotter</h1>
          <p className={"fs-4 mb-4"}>Learn to spot fake news by playing through three escape rooms.</p>
          <Link className={"btn btn-primary btn-lg px-5"} to={step.to}>
            {step.label}
          </Link>
          <RoomTrail className={"mt-5"} hydrated={hydrated} />
        </div>
      </div>
    </main>
  );
}
