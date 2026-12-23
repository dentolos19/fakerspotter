import { Link } from "@tanstack/react-router";

import StatusPage from "#/components/status-page";

export default function NotFound() {
  return (
    <>
      <meta name="robots" content="noindex" />
      <StatusPage
        stamp="404"
        title="Page Not Found"
        action={
          <Link className={"btn btn-primary btn-lg"} to={"/"} activeOptions={{ exact: true }}>
            Home
          </Link>
        }
      >
        The page that you&apos;re looking for does not exist.
      </StatusPage>
    </>
  );
}
