import StatusPage from "#/components/status-page";

export default function LoadError({ pending, onRetry }: { pending: boolean; onRetry: () => void }) {
  return (
    <StatusPage
      title="Loading Failed"
      action={
        <button type="button" className="btn btn-primary btn-lg" disabled={pending} onClick={onRetry}>
          {pending ? "Trying Again…" : "Try Again"}
        </button>
      }
    >
      <span role="alert">Unable to load this content. Check your connection and try again.</span>
    </StatusPage>
  );
}
