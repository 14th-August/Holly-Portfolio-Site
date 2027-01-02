import Image from "next/image";
import Link from "next/link";
import { FloralSpray } from "./Florals";
import GrowingFrame from "./GrowingFrame";
import SlideIn from "./SlideIn";
import { services, site } from "@/utils/site";
import { swipeOnGroupHover, swipeText } from "@/utils/swipe";

const swipe = `${swipeText} ${swipeOnGroupHover}`;

/* Checkerboard of photos and text: the photo switches sides each time, so the
   photo frames meet at their corners. Rows and columns overlap by the 1px of the
   outline, so where frames meet they share one line. On scroll each photo and its
   text fade in from opposite sides. Hovering anywhere on a row grows its photo to
   fill the frame, runs the pink swipe through its text and underlines "Learn
   more". On phones the photo always sits above its text.
   TODO: link each row to its own page once the service pages exist. */
export default function Services() {
  return (
    <section
      id="services"
      className="w-full scroll-mt-20 overflow-x-clip px-4 pb-20 md:px-6 md:pb-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1176px]">
        <h2 className="mb-10 -mr-[0.15em] text-center font-logo text-2xl font-semibold uppercase tracking-[0.15em] text-foreground">
          Services
        </h2>
        {services.map((service, index) => {
          const photoOnRight = index % 2 === 0;
          return (
            <Link
              key={service.title}
              href={site.bookingUrl}
              className="group relative grid grid-cols-1 items-center font-logo font-medium text-foreground md:grid-cols-2 md:not-first-of-type:-mt-px"
            >
              {/* On the page edge beside the text; grows with the spare width
                  there so it never reaches the words */}
              <FloralSpray
                flip={photoOnRight}
                className={`top-1/2 hidden w-[clamp(96px,calc(50vw-528px),280px)] -translate-y-1/2 lg:block ${
                  photoOnRight ? "left-[calc(50%-50vw)]" : "right-[calc(50%-50vw)]"
                }`}
              />
              <SlideIn
                from={photoOnRight ? "right" : "left"}
                className={`relative aspect-[612/640] ${
                  photoOnRight ? "md:order-last" : "md:-mr-px"
                }`}
              >
                <GrowingFrame>
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, (max-width: 1272px) 50vw, 588px"
                    className="object-cover object-top"
                  />
                </GrowingFrame>
              </SlideIn>
              <SlideIn
                from={photoOnRight ? "left" : "right"}
                className="px-4 py-12 text-center md:py-0 lg:px-16"
              >
                <h3 className={`-mr-[0.15em] inline-block text-2xl font-semibold uppercase tracking-[0.15em] lg:text-[1.75rem] xl:text-4xl ${swipe}`}>
                  {service.title}
                </h3>
                <p className={`mx-auto mt-4 max-w-md text-balance leading-relaxed ${swipe}`}>
                  {service.blurb}
                </p>
                <span className="relative mt-8 inline-block overflow-hidden pb-1.5 text-sm font-semibold uppercase tracking-[0.15em]">
                  <span className={`inline-block ${swipe}`}>Learn more →</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px -translate-x-[102%] bg-foreground transition-transform duration-500 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
                  />
                </span>
              </SlideIn>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
