import { expect, test } from "bun:test";

import { answerEarly, secureResponse } from "#/lib/http.server";

const answer = (path: string, method = "GET") => answerEarly(new Request(`https://example.com${path}`, { method }));

test("pages reach the router", () => {
  for (const path of ["/", "/about", "/room/1?x=/"]) expect(answer(path)).toBeUndefined();
  expect(answer("/about", "HEAD")).toBeUndefined();
});

test("a trailing slash redirects permanently and keeps the query and origin", () => {
  for (const [path, target] of [
    ["/about/", "/about"],
    ["/room/1//?x=1", "/room/1?x=1"],
    ["//evil.com/", "//evil.com"],
    ["//", "/"],
  ]) {
    const response = answer(path);
    expect(response?.status).toBe(308);
    expect(response?.headers.get("Location")).toBe(`https://example.com${target}`);
  }
});

test("other methods are refused", () => {
  const response = answer("/", "POST");
  expect(response?.status).toBe(405);
  expect(response?.headers.get("Allow")).toBe("GET, HEAD");
});

const baseline = Object.fromEntries(secureResponse(new Response()).headers);

test("security headers are added and the response is kept", async () => {
  const response = secureResponse(
    new Response("Missing", { status: 404, statusText: "Not Found", headers: { "Content-Type": "text/html" } }),
  );
  expect(response.status).toBe(404);
  expect(response.statusText).toBe("Not Found");
  expect(await response.text()).toBe("Missing");
  expect(response.headers.get("Content-Type")).toBe("text/html");
  expect(response.headers.get("Content-Security-Policy")).toContain("frame-ancestors 'none'");
  expect(response.headers.get("Strict-Transport-Security")).toBe("max-age=31536000");
  expect(response.headers.get("X-Content-Type-Options")).toBe("nosniff");
});

test("a policy the route already set is kept", () => {
  const response = secureResponse(new Response(null, { headers: { "Content-Security-Policy": "sandbox" } }));
  expect(response.headers.get("Content-Security-Policy")).toBe("sandbox");
});

test("a WebSocket upgrade is never touched", () => {
  const upgrade = { status: 101 } as Response;
  expect(secureResponse(upgrade)).toBe(upgrade);
});

test("static assets send the same headers", async () => {
  const [, block] = (await Bun.file("public/_headers").text()).split(/^\/\*\n/m);
  const headers = block
    .split("\n\n")[0]
    .split("\n")
    .map((line) => line.trim().split(/:\s(.*)/));
  expect(Object.fromEntries(headers.map(([name, value]) => [name.toLowerCase(), value]))).toEqual(baseline);
});
