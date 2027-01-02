import { instagram } from "./site";

/* Holly's latest Instagram posts, read on the server from Behold's JSON feed
   (behold.so), which looks after Instagram's access keys. The feed address is in
   the BEHOLD_FEED_URL environment variable. Until it is set, or if the feed
   fails, Holly's own photos from utils/site.ts are shown instead. */

export interface InstagramPost {
  id: string;
  href: string;
  image: string;
  alt: string;
}

const POST_COUNT = 4;
const TIMEOUT_MS = 5000;

/* The parts of Behold's reply used here. All optional: it comes from outside. */
interface BeholdPost {
  id?: string;
  permalink?: string;
  altText?: string | null;
  prunedCaption?: string | null;
  sizes?: { medium?: { mediaUrl?: string } };
}

const fallbackPosts: InstagramPost[] = instagram.fallbackPhotos.map((photo) => ({
  id: photo.src,
  href: instagram.url,
  image: photo.src,
  alt: photo.alt,
}));

function isHttpsOn(address: unknown, domain: string): address is string {
  if (typeof address !== "string" || !URL.canParse(address)) return false;
  const { protocol, hostname } = new URL(address);
  return protocol === "https:" && (hostname === domain || hostname.endsWith(`.${domain}`));
}

function describe(post: BeholdPost) {
  const text = (post.altText || post.prunedCaption || "").replace(/\s+/g, " ").trim();
  if (!text) return `Instagram post by @${instagram.handle}`;
  return text.length > 120 ? `${text.slice(0, 117).trimEnd()}...` : text;
}

/* Null when a post can't be shown. Only Behold's own image copies are used: the
   Instagram originals (`mediaUrl` on the post) appear to expire. The domain must
   also be allowed in next.config.ts, or the page would fail to render. */
function toPost(post: BeholdPost | null): InstagramPost | null {
  const image = post?.sizes?.medium?.mediaUrl;
  if (!post || !isHttpsOn(image, "behold.pictures")) return null;
  if (!isHttpsOn(post.permalink, "instagram.com")) return null;
  return { id: post.id ?? post.permalink, href: post.permalink, image, alt: describe(post) };
}

/* Always returns four. Checked every 12 hours and shared by all visitors, which
   keeps well within Behold's free monthly limit. */
export async function getInstagramPosts(): Promise<InstagramPost[]> {
  const feedUrl = process.env.BEHOLD_FEED_URL;
  if (!feedUrl) return fallbackPosts;

  try {
    const response = await fetch(feedUrl, {
      next: { revalidate: 43200 },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`status ${response.status}`);

    const feed: { posts?: unknown } | null = await response.json();
    if (!Array.isArray(feed?.posts)) throw new Error("no posts in the reply");

    const posts = feed.posts.map(toPost).filter((post) => post !== null);
    return [...posts, ...fallbackPosts].slice(0, POST_COUNT);
  } catch (error) {
    console.warn("Instagram feed unavailable, showing Holly's own photos:", error);
    return fallbackPosts;
  }
}
