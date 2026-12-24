import { createFileRoute, Link } from "@tanstack/react-router";
import useSWR from "swr";

import LoadError from "#/components/load-error";
import Loading from "#/components/loading";
import PageText from "#/components/page-text";
import { fetchText } from "#/lib/client";
import { publicHead } from "#/lib/seo";

export const Route = createFileRoute("/about")({
  component: Page,
  head: () => publicHead("/about", "About", "Who made Faker Spotter, and why spotting fake news is worth practicing."),
});

function Page() {
  const { data: text, error, isValidating, mutate } = useSWR("/assets/about.md", fetchText);
  if (error && text === undefined) return <LoadError pending={isValidating} onRetry={() => void mutate()} />;
  if (text === undefined) return <Loading />;

  return (
    <main>
      <h1 className={"fw-bold mb-3"}>About</h1>
      <PageText>{text}</PageText>
      <div className={"mt-4"}>
        <Link className={"btn btn-outline-secondary"} to={"/"} activeOptions={{ exact: true }}>
          Home
        </Link>
      </div>
    </main>
  );
}
