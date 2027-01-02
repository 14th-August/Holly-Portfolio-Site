/* Pink swipe shared by the header links and outlined buttons. The letters are
   filled by a gradient of the text colour with a slanted pink band in it, clipped to the
   glyphs so nothing is drawn over the text. At rest the band sits out of view
   to the left; the trigger classes slide it through the letters and out to the
   right. The transition exists only while hovered or focused, so leaving resets
   it without a second swipe. Text in another colour sets it with
   --swipe-base. */
export const swipeBand =
  "bg-[linear-gradient(110deg,var(--swipe-base,var(--foreground))_42%,var(--accent)_44%,var(--accent)_56%,var(--swipe-base,var(--foreground))_58%)] bg-[length:300%_100%] bg-[position:100%_0]";

export const swipeText = `text-transparent bg-clip-text ${swipeBand}`;

/* Trigger when the text itself is hovered or focused */
export const swipeOnHover =
  "hover:bg-[position:0%_0] hover:transition-[background-position] hover:duration-[1540ms] hover:ease-in-out focus-visible:bg-[position:0%_0] focus-visible:transition-[background-position] focus-visible:duration-[1540ms] focus-visible:ease-in-out";

/* Trigger when a parent marked `group` is hovered or focused */
export const swipeOnGroupHover =
  "group-hover:bg-[position:0%_0] group-hover:transition-[background-position] group-hover:duration-[1540ms] group-hover:ease-in-out group-focus-visible:bg-[position:0%_0] group-focus-visible:transition-[background-position] group-focus-visible:duration-[1540ms] group-focus-visible:ease-in-out";

/* Trigger when a link inside a parent marked `group/cta` is hovered or focused,
   so text beside a button can swipe along with it */
export const swipeOnCtaHover =
  "group-has-[a:hover,a:focus-visible]/cta:bg-[position:0%_0] group-has-[a:hover,a:focus-visible]/cta:transition-[background-position] group-has-[a:hover,a:focus-visible]/cta:duration-[1540ms] group-has-[a:hover,a:focus-visible]/cta:ease-in-out";
