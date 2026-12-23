import { ROOMS } from "#/lib/rooms";
import settings from "#/lib/settings";

/** The three rooms in order, with a check on each one that is complete. */
export default function RoomTrail({ className = "", hydrated }: { className?: string; hydrated: boolean }) {
  return (
    <ol className={`list-unstyled d-flex flex-wrap gap-2 mb-0 ${className}`}>
      {Object.values(ROOMS).map(({ name, number }) => {
        const completed = hydrated && settings.isCompleted(number);
        return (
          <li key={number} className={"bg-white border rounded-pill px-3 py-1 fw-semibold"}>
            <span
              className={`me-2 fw-bold ${completed ? "text-success" : "text-primary"}`}
              aria-hidden={completed || undefined}
            >
              {completed ? "✓" : number}
            </span>
            <span className={"visually-hidden"}> </span>
            {name}
            {completed && <span className={"visually-hidden"}> (completed)</span>}
          </li>
        );
      })}
    </ol>
  );
}
