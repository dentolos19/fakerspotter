import { Link } from "@tanstack/react-router";

import StatusPage from "#/components/status-page";

/** Shown when a page cannot be played now. The Play page resumes at the first incomplete room. */
export default function RoomClosed({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <StatusPage
      title={title}
      action={
        <Link className={"btn btn-primary btn-lg"} to={"/play"}>
          Play
        </Link>
      }
    >
      {children}
    </StatusPage>
  );
}
