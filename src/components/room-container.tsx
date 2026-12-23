import { useMemo } from "react";

import { useTips } from "#/lib/database";
import { pickRandom } from "#/lib/utilities";

export default function RoomContainer({
  className = "",
  title,
  children,
}: {
  className?: string;
  title: string;
  children: React.ReactNode;
}) {
  const { data: tips, isLoading } = useTips();
  const tip = useMemo(() => (tips ? pickRandom(tips) : undefined), [tips]);

  return (
    <main>
      {isLoading && (
        <div className={"alert alert-primary placeholder-glow"} aria-hidden>
          <span className={"placeholder col-6"} />
        </div>
      )}
      {tip && <div className={"alert alert-primary"}>{tip}</div>}
      <div className={"card"}>
        <h1 className={"card-header fs-6 fw-normal lh-base"}>{title}</h1>
        <div className={`card-body ${className}`}>{children}</div>
      </div>
    </main>
  );
}
