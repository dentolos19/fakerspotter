import { AWARDS } from "#/lib/awards";

/** Every award and the score it takes, best first. */
export default function AwardList() {
  return (
    <ul className={"list-group"}>
      {AWARDS.map(({ image, minimum, title }, index) => (
        <li key={title} className={"list-group-item d-flex align-items-center gap-3 py-3"}>
          <div className={"award-mark"}>
            <img className={image === "/icon.png" ? "whole" : undefined} alt={""} src={image} />
          </div>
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
