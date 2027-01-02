import Image from "next/image";
import ElfsightWidget from "./ElfsightWidget";
import { FloralBottomLeft, FloralTopRight } from "./Florals";
import GrowingFrame from "./GrowingFrame";
import OutlineButton from "./OutlineButton";
import { getInstagramPosts } from "@/utils/instagram";
import { instagram } from "@/utils/site";
import { swipeOnCtaHover, swipeText } from "@/utils/swipe";

/* Instagram section. Shows the Elfsight widget once its ID is set in
   utils/site.ts; until then, or if it fails, four framed photos that come from
   utils/instagram.ts (Behold's feed if connected, otherwise Holly's own).
   The page and flower colours are changed here, so the button and frames match
   the pink and the flowers are white. Hovering the handle runs the swipe through the title too. */
export default async function InstagramFeed() {
  const posts = await getInstagramPosts();
  const photos = (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
      {posts.map((post) => (
        <li key={post.id}>
          <a
            href={post.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${post.alt} (opens Instagram in a new tab)`}
            className="group relative block aspect-square"
          >
            <GrowingFrame>
              <Image
                src={post.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 50vw, 276px"
                className="object-cover object-[50%_20%]"
              />
            </GrowingFrame>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="relative isolate w-full overflow-hidden bg-blush px-4 py-16 font-logo text-foreground [--background:var(--blush)] [--floral:white] md:px-6 md:py-20 lg:px-12">
      <FloralTopRight className="w-44 md:w-64 md:stroke-[1.5] lg:w-[380px]" />
      <FloralBottomLeft className="w-44 md:w-64 md:stroke-[1.5] lg:w-[380px]" />
      <div className="mx-auto max-w-[1176px]">
        <div className="group/cta mb-8 flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <h2
            className={`text-center text-2xl font-semibold uppercase tracking-[0.15em] ${swipeText} ${swipeOnCtaHover}`}
          >
            Follow on Instagram
          </h2>
          <OutlineButton href={instagram.url} newTab className="normal-case!">
            @{instagram.handle}
          </OutlineButton>
        </div>
        {instagram.elfsightAppId ? (
          <ElfsightWidget appId={instagram.elfsightAppId}>{photos}</ElfsightWidget>
        ) : (
          photos
        )}
      </div>
    </section>
  );
}
