import { type ErrorComponentProps, Link, useRouter } from "@tanstack/react-router";

export default function ErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter();

  return (
    <main className={"d-flex flex-column align-items-center mt-4 text-center"}>
      <h1>Something Went Wrong</h1>
      <p>This page failed to load. Try again, or return to the home page.</p>
      <div className={"btn-group"}>
        <button
          type="button"
          className={"btn btn-primary"}
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          Try Again
        </button>
        <Link className={"btn btn-secondary"} to={"/"} activeOptions={{ exact: true }}>
          Home
        </Link>
      </div>
    </main>
  );
}
