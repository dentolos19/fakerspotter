import { Link } from "@tanstack/react-router";

import StatusPage from "#/components/status-page";
import { resumeStep } from "#/lib/progress";

/** Shown when a page cannot be played now. It leads to where the player should be instead. */
export default function RoomClosed({ title, children }: { title: string; children: React.ReactNode }) {
  const step = resumeStep();

  return (
    <StatusPage
      title={title}
      action={
        <Link className={"btn btn-primary btn-lg"} to={step.to}>
          {step.label}
        </Link>
      }
    >
      {children}
    </StatusPage>
  );
}
