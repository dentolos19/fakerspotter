import { Link } from "@tanstack/react-router";

export default function NotFound() {
  return (
    <main className={"d-flex flex-column align-items-center mt-4 text-center"}>
      <meta name="robots" content="noindex" />
      <h1>404</h1>
      <p>The page that you&apos;re looking for does not exist.</p>
      <Link className={"btn btn-primary"} to={"/"} activeOptions={{ exact: true }}>
        Home
      </Link>
    </main>
  );
}
