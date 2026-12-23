import { Link } from "@tanstack/react-router";

/** Shown when a page cannot be played now. The Play page resumes at the first incomplete room. */
export default function RoomClosed({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main>
      <h1 className={"visually-hidden"}>{title}</h1>
      <div className={"alert alert-danger"}>{children}</div>
      <Link className={"btn btn-primary"} to={"/play"}>
        Play
      </Link>
    </main>
  );
}
