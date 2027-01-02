import { FloralSprig } from "./Florals";
import PhotoCarousel from "./PhotoCarousel";
import PhotoFrame from "./PhotoFrame";
import SlideIn from "./SlideIn";
import { aboutMe } from "@/utils/site";
import { swipeOnGroupHover, swipeText } from "@/utils/swipe";

/* The top of this section shows when the page loads, so it fades in there and
   then, one second behind the section above. The margin leaves it for later if
   only a sliver is showing. */
const fade = { holdFor: 1, viewport: { amount: 0, margin: "0px 0px -10% 0px" } } as const;

/* About Me: outlined slideshow on the left, text on the right. Side by side, the
   slideshow stretches to the height of the text, so the text size sets how tall it
   is. On scroll they fade in from opposite sides. Hovering anywhere in the section
   zooms the photos inside their frame, runs the pink swipe through the outline and
   all the text, and extends the heading's line to full width. */
export default function AboutMe() {
  return (
    <section className="group relative w-full overflow-x-clip px-4 py-16 font-logo font-medium text-foreground md:px-6 md:py-24 lg:px-12">
      <FloralSprig flip className="bottom-0 left-0 hidden w-32 lg:block xl:w-52" />
      <div className="mx-auto flex max-w-[1176px] flex-col items-center gap-12 md:flex-row md:items-stretch md:justify-between md:gap-12 lg:gap-20">
        <SlideIn
          from="left"
          {...fade}
          className="relative w-full max-w-[280px] shrink-0 md:flex lg:max-w-[375px]"
        >
          <PhotoFrame swipeOn={swipeOnGroupHover} className="md:flex md:flex-1">
            <div className="relative aspect-[355/494] overflow-hidden bg-placeholder md:aspect-auto md:flex-1">
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none">
                <PhotoCarousel images={aboutMe.images} sizes="(max-width: 1024px) 280px, 375px" />
              </div>
            </div>
          </PhotoFrame>
        </SlideIn>
        <SlideIn
          from="right"
          {...fade}
          className="w-full min-w-0 md:max-w-[665px] md:flex-1"
        >
          {/* The negative margins trim the spare line height around the
              text, so its first and last lines meet the photo's edges */}
          <div className="-mt-[0.16em] inline-block text-2xl lg:text-[1.75rem] xl:text-4xl">
            <h2
              className={`-mr-[0.15em] font-semibold uppercase leading-none tracking-[0.15em] ${swipeText} ${swipeOnGroupHover}`}
            >
              {aboutMe.title}
            </h2>
            <div className="mt-5 h-0.5 w-12 bg-accent transition-[width] duration-700 ease-out group-hover:w-full motion-reduce:transition-none" />
          </div>
          <p className={`mt-6 text-xl leading-normal lg:text-2xl ${swipeText} ${swipeOnGroupHover}`}>
            {aboutMe.intro}
          </p>
          <div
            className={`-mb-[0.45em] mt-6 space-y-5 text-pretty leading-relaxed [--swipe-base:var(--soft)] md:text-lg xl:text-xl ${swipeText} ${swipeOnGroupHover}`}
          >
            {aboutMe.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </SlideIn>
      </div>
    </section>
  );
}
