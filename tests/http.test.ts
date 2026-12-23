import { expect, test } from "bun:test";

import { answerEarly } from "#/lib/http.server";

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
