// Cloudflare Workers static assets are capped at 25 MiB per file, and
// flywire-topology.bin is ~32 MB. After `opennextjs-cloudflare build`, split
// any oversized asset into <name>.partN chunks plus a <name>.parts.json
// manifest, and drop the original from the upload. The client
// (src/lib/fetch-large.ts) reassembles them; public/data keeps the whole
// file for `next dev` and the offline scripts.
import { readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = ".open-next/assets";
const LIMIT = 25 * 1024 * 1024;
const CHUNK = 20 * 1024 * 1024;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (st.size > LIMIT) split(p);
  }
}

function split(p) {
  const buf = readFileSync(p);
  const parts = Math.ceil(buf.length / CHUNK);
  for (let i = 0; i < parts; i++) writeFileSync(`${p}.part${i}`, buf.subarray(i * CHUNK, (i + 1) * CHUNK));
  writeFileSync(`${p}.parts.json`, JSON.stringify({ parts, bytes: buf.length }));
  unlinkSync(p);
  console.log(`split ${p} (${buf.length} bytes) into ${parts} parts`);
}

walk(ROOT);
