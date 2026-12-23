export default function Loading() {
  return (
    <main className={"d-flex justify-content-center my-auto"}>
      <div className={"spinner-border text-primary"} role={"status"}>
        <span className={"visually-hidden"}>Loading…</span>
      </div>
    </main>
  );
}
