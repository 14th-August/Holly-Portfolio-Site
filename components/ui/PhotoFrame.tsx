import { swipeBand } from "@/utils/swipe";

/* Thin outline with a small gap around whatever is inside. The outline is the
   pink swipe showing 1px around a box in the page colour; `swipeOn` takes the
   trigger classes from utils/swipe, and `gap` the padding. Its parent needs to be `relative`. */
export default function PhotoFrame({
  swipeOn,
  gap = "p-2.5 lg:p-3",
  className = "",
  children,
}: {
  swipeOn: string;
  gap?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div aria-hidden="true" className={`absolute inset-0 bg-foreground ${swipeBand} ${swipeOn}`} />
      <div className={`relative m-px bg-background ${gap} ${className}`}>{children}</div>
    </>
  );
}
