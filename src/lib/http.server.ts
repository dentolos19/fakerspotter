// TanStack Start renders a page for every method and redirects a trailing slash with a temporary 307. The site only
// has pages to read, and the addresses without a slash are permanent.
export function answerEarly(request: Request) {
  if (request.method !== "GET" && request.method !== "HEAD")
    return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });

  const url = new URL(request.url);
  if (url.pathname === "/" || !url.pathname.endsWith("/")) return;
  url.pathname = url.pathname.replace(/\/+$/, "");
  return new Response(null, { status: 308, headers: { Location: url.href } });
}
