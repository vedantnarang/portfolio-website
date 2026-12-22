import "server-only";
import { z } from "zod";
import { SAVED_VIDEOS, type Video } from "@/data/videos";

const FEED_URL =
  "https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fwww.youtube.com%2Ffeeds%2Fvideos.xml%3Fchannel_id%3DUCOYJuKWoH5WhLN_y9hvVFFg";
const feedSchema = z.object({
  feed: z.object({ link: z.literal("https://www.youtube.com/channel/UCOYJuKWoH5WhLN_y9hvVFFg") }),
  items: z.array(z.unknown()).min(1),
});
const uploadSchema = z.object({
  guid: z.string().regex(/^yt:video:[\w-]{11}$/),
  title: z.string().trim().min(1),
});

export async function getUploads(): Promise<readonly Video[]> {
  try {
    const response = await fetch(FEED_URL, {
      signal: AbortSignal.timeout(6500),
      credentials: "omit",
      redirect: "error",
      // Uploads are infrequent. Share one hourly refresh across visitors.
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error("Feed unavailable");
    const data: unknown = await response.json();
    const { items } = feedSchema.parse(data);
    const uploads = new Map<string, string>();
    for (const item of items) {
      const result = uploadSchema.safeParse(item);
      if (!result.success) continue;
      const id = result.data.guid.slice("yt:video:".length);
      if (!uploads.has(id)) uploads.set(id, result.data.title);
    }
    if (uploads.size) return Array.from(uploads);
  } catch {
    console.warn("YouTube feed unavailable or invalid. Using saved videos.");
    return SAVED_VIDEOS;
  }
  console.warn("YouTube feed contained no valid uploads. Using saved videos.");
  return SAVED_VIDEOS;
}
