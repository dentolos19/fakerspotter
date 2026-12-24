import { AWARDS } from "#/lib/awards";

export function AwardMark({ image, large = false }: { image: string; large?: boolean }) {
  return (
    <div className={`award-mark${large ? " award-mark-lg" : ""}`}>
      <img className={image === "/icon.png" ? "whole" : undefined} alt={""} src={image} />
    </div>
  );
}

/** The five awards from first to last, filled up to the one that a score earns. */
export function AwardSteps({ score }: { score: number }) {
  return (
    <ol className={"award-steps meter list-unstyled d-flex gap-1 mx-auto mt-4 mb-0"}>
      {[...AWARDS].reverse().map(({ image, minimum, title }) => {
        const earned = score >= minimum;
        return (
          <li key={title} className={earned ? undefined : "locked"}>
            <span className={earned ? "filled" : undefined} />
            <AwardMark image={image} />
            <span className={"visually-hidden"}>
              {title}, {earned ? "earned" : "not earned"} at{" "}
            </span>
            <small className={earned ? "fw-semibold" : "text-body-secondary"}>{minimum}</small>
          </li>
        );
      })}
    </ol>
  );
}

/** Every award and the score it takes, best first. */
export default function AwardList() {
  return (
    <ul className={"list-group"}>
      {AWARDS.map(({ image, minimum, title }, index) => (
        <li key={title} className={"list-group-item d-flex align-items-center gap-3 py-3"}>
          <AwardMark image={image} />
          <div className={"d-flex flex-wrap flex-grow-1 justify-content-between column-gap-3"}>
            <span className={"fw-semibold"}>{title}</span>
            <span className={"text-body-secondary"}>
              {index === 0 ? minimum : `${minimum}–${AWARDS[index - 1].minimum - 1}`} points
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
