import { expect, spyOn, test } from "bun:test";

import { fetchText } from "#/lib/database";

test("text requests return content and reject unsuccessful responses", async () => {
  const fetch = spyOn(globalThis, "fetch");
  try {
    fetch.mockResolvedValueOnce(new Response("content"));
    expect(await fetchText("/content")).toBe("content");

    fetch.mockResolvedValueOnce(new Response("not found", { status: 404 }));
    await expect(fetchText("/missing")).rejects.toThrow("Failed to load /missing: 404");
  } finally {
    fetch.mockRestore();
  }
});

test("every room has questions and every news image exists", async () => {
  const load = (name: string) => Bun.file(`public/database/${name}.json`).json();
  const [statements, headlines, news, tips] = await Promise.all(
    ["statements", "headlines-closed", "news", "tips"].map(load),
  );
  for (const list of [statements, headlines, news, tips]) expect(list.length).toBeGreaterThan(0);
  for (const { imageAlt, imageUrl } of news) {
    expect(await Bun.file(`public${imageUrl}`).exists()).toBe(true);
    expect(imageAlt).toBeString();
    expect(imageAlt.length).toBeGreaterThan(20);
  }
});
