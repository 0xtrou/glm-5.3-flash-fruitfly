/**
 * Fetch a large binary (flywire-topology.bin is ~32 MB). Vercel serves static
 * files of this size whole, so no chunking is needed; the version query keeps
 * the URL stable per data release.
 */
export async function fetchLargeBinary(url: string, version: number): Promise<ArrayBuffer> {
  const res = await fetch(`${url}?v=${version}`);
  if (!res.ok) throw new Error(`${url} HTTP ${res.status}`);
  return res.arrayBuffer();
}
