export default function LoadError({ pending, onRetry }: { pending: boolean; onRetry: () => void }) {
  return (
    <main>
      <div className="alert alert-danger" role="alert">
        Unable to load this content. Check your connection and try again.
      </div>
      <button type="button" className="btn btn-primary" disabled={pending} onClick={onRetry}>
        {pending ? "Trying Again…" : "Try Again"}
      </button>
    </main>
  );
}
