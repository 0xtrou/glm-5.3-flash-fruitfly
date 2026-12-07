/**
 * Fetch a binary that may be served in chunks. Cloudflare static assets are
 * capped at 25 MiB per file, so the deploy step (scripts/split-large-assets.mjs)
 * splits oversized files into `<url>.partN` + `<url>.parts.json`. When no
 * manifest exists (e.g. `next dev`), the whole file is fetched as before.
 */
export async function fetchLargeBinary(url: string, version: number): Promise<ArrayBuffer> {
  const manifest = await fetch(`${url}.parts.json?v=${version}`);
  if (manifest.ok && (manifest.headers.get("content-type") ?? "").includes("json")) {
    const { parts, bytes } = (await manifest.json()) as { parts: number; bytes: number };
    const chunks = await Promise.all(
      Array.from({ length: parts }, async (_, i) => {
        const res = await fetch(`${url}.part${i}?v=${version}`);
        if (!res.ok) throw new Error(`${url} part ${i} HTTP ${res.status}`);
        return new Uint8Array(await res.arrayBuffer());
      }),
    );
    const out = new Uint8Array(bytes);
    let off = 0;
    for (const c of chunks) {
      out.set(c, off);
      off += c.length;
    }
    return out.buffer;
  }
  const res = await fetch(`${url}?v=${version}`);
  if (!res.ok) throw new Error(`${url} HTTP ${res.status}`);
  return res.arrayBuffer();
}
