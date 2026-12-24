async function fetchContent(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });

  if (!response.ok) {
    throw new Error(`Failed to load ${url}: ${response.status} ${response.statusText}`);
  }

  return response;
}

export async function fetchJson<T>(url: string) {
  return (await (await fetchContent(url)).json()) as T;
}

export async function fetchText(url: string) {
  return (await fetchContent(url)).text();
}
