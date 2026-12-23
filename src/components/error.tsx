import { type ErrorComponentProps, Link, useRouter } from "@tanstack/react-router";

import StatusPage from "#/components/status-page";

export default function ErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter();

  return (
    <StatusPage
      title="Something Went Wrong"
      action={
        <>
          <button
            type="button"
            className={"btn btn-primary btn-lg"}
            onClick={() => {
              void router.invalidate();
              reset();
            }}
          >
            Try Again
          </button>
          <Link className={"btn btn-outline-secondary btn-lg"} to={"/"} activeOptions={{ exact: true }}>
            Home
          </Link>
        </>
      }
    >
      This page failed to load. Try again, or return to the home page.
    </StatusPage>
  );
}
