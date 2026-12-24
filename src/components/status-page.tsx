import { focusOnMount } from "#/lib/utils";

/** A page that only explains what happened and offers the next step, such as an error or a closed room. */
export default function StatusPage({
  title,
  action,
  children,
  details,
  focusTitle = false,
  stamp,
}: {
  title: string;
  action: React.ReactNode;
  children: React.ReactNode;
  /** More to read below the next step. */
  details?: React.ReactNode;
  /** Moves focus to the title, for when this replaces the control that was just used. */
  focusTitle?: boolean;
  stamp?: string;
}) {
  return (
    <main className={"my-auto py-4 text-center"}>
      {stamp && <div className={"stamp mb-4"}>{stamp}</div>}
      <h1 className={"fw-bold"} ref={focusTitle ? focusOnMount : undefined} tabIndex={focusTitle ? -1 : undefined}>
        {title}
      </h1>
      <div className={"fs-5 mb-4"}>{children}</div>
      <div className={"d-flex flex-wrap justify-content-center gap-2"}>{action}</div>
      {details}
    </main>
  );
}
