import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import useSWR from "swr";

import LoadError from "#/components/load-error";
import Loading from "#/components/loading";
import { fetchText } from "#/lib/database";
import settings from "#/lib/settings";

export const Route = createFileRoute("/play")({ component: Page });

function Page() {
  const navigate = useNavigate();

  const { data: text, error, isValidating, mutate } = useSWR("/assets/intro.md", fetchText);
  if (error && text === undefined) return <LoadError pending={isValidating} onRetry={() => void mutate()} />;
  if (text === undefined) return <Loading />;

  const startHandler = () => {
    if (settings.isRoom3Completed) {
      void navigate({ to: "/finish" });
    } else if (settings.isRoom2Completed) {
      void navigate({ to: "/room/3" });
    } else if (settings.isRoom1Completed) {
      void navigate({ to: "/room/2" });
    } else {
      void navigate({ to: "/room/1" });
    }
  };

  return (
    <main>
      <h1 className={"visually-hidden"}>How to Play</h1>
      <ReactMarkdown>{text}</ReactMarkdown>
      <div className={"d-flex justify-content-center"}>
        <div className={"btn-group"}>
          <button type="button" className={"btn btn-primary"} onClick={startHandler}>
            Start
          </button>
          <Link className={"btn btn-secondary"} to={"/"} activeOptions={{ exact: true }}>
            Back
          </Link>
        </div>
      </div>
    </main>
  );
}
