import Link from "next/link";
import { swipeBand, swipeOnGroupHover, swipeText } from "@/utils/swipe";

/* Square outline. On hover the pink swipe runs through the label and the outline
   together, while the label grows slightly. The outline is the swipe showing 1px
   around a centre in the page colour. bg-foreground fills the last part-pixel of
   the right edge, which the gradient doesn't reach. */
export default function OutlineButton({
  href,
  className = "",
  newTab = false,
  children,
}: {
  href: string;
  className?: string;
  newTab?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
      className={`group relative inline-block border border-transparent px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-px bg-foreground ${swipeBand} ${swipeOnGroupHover}`}
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-background" />
      <span className="relative inline-block transition-transform duration-500 ease-out group-hover:scale-110 group-focus-visible:scale-110">
        <span className={`inline-block ${swipeText} ${swipeOnGroupHover}`}>
          {children}
        </span>
      </span>
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
    </Link>
  );
}
