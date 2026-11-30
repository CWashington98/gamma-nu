// Pulls the chapter's latest Instagram posts into src/data/instagram.json before each build.
//
// Needs IG_ACCESS_TOKEN: a long-lived token from the Instagram API with Instagram Login
// (Business or Creator account). Without it, the script leaves the existing file alone,
// so local builds and previews always work.
//
// Instagram image URLs expire, so images are downloaded into public/ig/ at build time.
// A nightly rebuild (see .github/workflows/nightly.yml) keeps the feed and token fresh.

import { mkdir, writeFile, readdir, unlink } from "node:fs/promises";

const token = process.env.IG_ACCESS_TOKEN;
const DATA = new URL("../src/data/instagram.json", import.meta.url);
const IMG_DIR = new URL("../public/ig/", import.meta.url);
const LIMIT = 9;

if (!token) {
  console.log("[instagram] IG_ACCESS_TOKEN not set, keeping existing posts.");
  process.exit(0);
}

const api = "https://graph.instagram.com";

try {
  // Refreshing on every build keeps the 60-day token alive as long as the site rebuilds at least monthly.
  await fetch(`${api}/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`).catch(() => {});

  const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
  const res = await fetch(`${api}/me/media?fields=${fields}&limit=${LIMIT}&access_token=${token}`);
  if (!res.ok) throw new Error(`Instagram API responded ${res.status}: ${await res.text()}`);
  const { data } = await res.json();

  await mkdir(IMG_DIR, { recursive: true });
  for (const f of await readdir(IMG_DIR)) if (f.startsWith("post-")) await unlink(new URL(f, IMG_DIR));

  const posts = [];
  for (const item of data) {
    const src = item.media_type === "VIDEO" ? item.thumbnail_url : item.media_url;
    if (!src) continue;
    const file = `post-${item.id}.jpg`;
    const img = await fetch(src);
    if (!img.ok) continue;
    await writeFile(new URL(file, IMG_DIR), Buffer.from(await img.arrayBuffer()));
    posts.push({
      id: item.id,
      image: `/ig/${file}`,
      caption: (item.caption ?? "").split("\n")[0].slice(0, 220),
      permalink: item.permalink,
      timestamp: item.timestamp,
    });
  }

  await writeFile(DATA, JSON.stringify({ sample: false, syncedAt: new Date().toISOString(), posts }, null, 2) + "\n");
  console.log(`[instagram] Synced ${posts.length} posts.`);
} catch (err) {
  // Never fail the build over Instagram. The site just shows the last posts it had.
  console.warn(`[instagram] Sync failed, keeping existing posts. ${err.message}`);
}
