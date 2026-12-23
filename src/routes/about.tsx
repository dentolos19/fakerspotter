import { createFileRoute, Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import useSWR from "swr";

import LoadError from "#/components/load-error";
import Loading from "#/components/loading";
import { fetchText } from "#/lib/database";

export const Route = createFileRoute("/about")({ component: Page });

function Page() {
  const { data: text, error, isValidating, mutate } = useSWR("/assets/about.md", fetchText);
  if (error && text === undefined) return <LoadError pending={isValidating} onRetry={() => void mutate()} />;
  if (text === undefined) return <Loading />;

  return (
    <main>
      <h1 className={"visually-hidden"}>About</h1>
      <ReactMarkdown>{text}</ReactMarkdown>
      <div className={"d-flex justify-content-center"}>
        <Link className={"btn btn-secondary"} to={"/"} activeOptions={{ exact: true }}>
          Back
        </Link>
      </div>
    </main>
  );
}
