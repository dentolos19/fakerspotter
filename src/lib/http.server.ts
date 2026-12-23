const SECURITY_HEADERS = {
  "Content-Security-Policy": "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  "Permissions-Policy": "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
};

// A policy that a route sets takes precedence over the defaults.
export function secureResponse(response: Response) {
  if (response.status === 101) return response;
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) if (!headers.has(name)) headers.set(name, value);
  return new Response(response.body, { headers, status: response.status, statusText: response.statusText });
}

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
