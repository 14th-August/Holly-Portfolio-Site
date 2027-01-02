import Link from "next/link";
import { FaInstagram } from "react-icons/fa";
import { FloralFooter } from "./Florals";
import OutlineButton from "./OutlineButton";
import { footer, instagram, navLinks, site } from "@/utils/site";
import { swipeBand, swipeOnCtaHover, swipeOnGroupHover, swipeOnHover, swipeText } from "@/utils/swipe";

/* End of the landing page: an invitation to book on the left, page links on the
   right, small print and Instagram underneath. Hovering the button runs the
   pink swipe through the heading and the line as well. */
export default function Footer() {
  return (
    <footer className="relative w-full px-4 py-12 font-logo text-foreground md:px-6 md:py-16 lg:px-12">
      <FloralFooter className="w-36 lg:w-[clamp(240px,calc(90vw-912px),400px)]" />
      <div className="relative mx-auto max-w-[1176px] pt-10">
        <div className="flex flex-col items-center gap-12 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="group/cta">
            {/* Line across the whole footer. Inside this block so it swipes with the
                button; the padding makes the line itself easy to hover. */}
            <div aria-hidden="true" className="group absolute inset-x-0 -top-3 py-3">
              <div className={`h-px ${swipeBand} ${swipeOnCtaHover} ${swipeOnGroupHover}`} />
            </div>
            <h2
              className={`w-fit text-2xl font-semibold uppercase leading-snug tracking-[0.15em] lg:text-3xl lg:leading-snug ${swipeText} ${swipeOnCtaHover}`}
            >
              {footer.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <OutlineButton href={site.bookingUrl} className="mt-8">
              Book Now
            </OutlineButton>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-col gap-4 text-sm font-medium tracking-[0.1em]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`inline-block ${swipeText} ${swipeOnHover}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col-reverse items-center gap-8 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <p className="text-xs leading-relaxed text-soft">
            <span className="block">{site.copyright}</span>
            <span className="block">{site.editorNote}</span>
          </p>
          <a
            href={instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram (opens in a new tab)"
            className="transition-colors duration-500 hover:text-accent focus-visible:text-accent"
          >
            <FaInstagram size={26} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
