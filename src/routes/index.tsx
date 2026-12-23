import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Page });

function Page() {
  return (
    <main className={"text-center"}>
      <h1>Faker Spotter</h1>
      <p>A cyberwellness digital toolkit for learning on how to protect yourself from fake news!</p>
      <Link className={"btn btn-primary"} to={"/play"}>
        Play
      </Link>
    </main>
  );
}
