import { Fragment } from "react";
import Logo from "../web/Logo";
import { philosophyImages, passions, site } from "@/utils/site";
import OutlineButton from "./OutlineButton";
import PhotoCarousel from "./PhotoCarousel";
import { FloralSpray } from "./Florals";
import PhotoFrame from "./PhotoFrame";
import { swipeOnCtaHover, swipeOnGroupHover, swipeText } from "@/utils/swipe";

const swipe = `${swipeText} ${swipeOnCtaHover}`;

/* Text and photos side by side, centred on the page as one group. On load both
   fade in from below, the photos just after the text. Hovering the button
   runs the pink swipe through the logo, specialties and photo outline as well;
   hovering the photos swipes only their outline. */
export default function Philosophy() {
  return (
    <section className="relative w-full pb-10 pt-16 font-normal md:pb-14 md:pt-28">
      <FloralSpray className="right-0 top-4 hidden w-40 lg:block xl:w-[270px]" />
      <div className="group/cta mx-auto flex max-w-[1400px] flex-col items-center justify-center gap-10 px-4 md:flex-row md:px-6 lg:gap-16 lg:px-12 xl:gap-24">
        <div className="shrink-0 text-center opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100">
          <h2 className={`text-4xl font-medium lg:text-5xl xl:text-6xl ${swipe}`}>
            <Logo />
          </h2>
          {/* Header link lettering, one weight lighter */}
          <p className={`mt-5 font-header text-sm font-semibold uppercase tracking-[0.15em] lg:text-xl ${swipe}`}>
            {passions.map((passion, index) => (
              <Fragment key={passion}>
                {index > 0 && " | "}
                {passion.trim()}
              </Fragment>
            ))}
          </p>
          <OutlineButton href={site.bookingUrl} className="mt-8">
            Become a Client
          </OutlineButton>
        </div>
        <div className="group relative w-full min-w-0 opacity-0 animate-fade-in-up [animation-delay:0.2s] motion-reduce:animate-none motion-reduce:opacity-100 md:max-w-[640px] md:flex-1">
          <PhotoFrame swipeOn={`${swipeOnGroupHover} ${swipeOnCtaHover}`}>
            <div className="aspect-[8/5] overflow-hidden bg-placeholder md:aspect-[2/1]">
              <PhotoCarousel images={philosophyImages} />
            </div>
          </PhotoFrame>
        </div>
      </div>
    </section>
  );
}
