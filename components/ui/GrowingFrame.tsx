import PhotoFrame from "./PhotoFrame";
import { swipeOnGroupHover } from "@/utils/swipe";

/* Frame whose photo or slideshow grows to fill it when a parent marked `group`
   is hovered, while the pink swipe runs through the outline. At rest the
   content is clipped to leave the gap; hovering opens the clip as it grows.
   Fills its parent, which needs to be `relative` and have a size. */
export default function GrowingFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <PhotoFrame swipeOn={swipeOnGroupHover} gap="" className="h-[calc(100%-2px)]">
        <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:inset(0.625rem)] group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)] motion-reduce:transition-none lg:[clip-path:inset(0.75rem)] lg:group-hover:[clip-path:inset(0)] lg:group-focus-visible:[clip-path:inset(0)]">
          <div className="relative h-full scale-[0.965] transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transition-none">
            {children}
          </div>
        </div>
      </PhotoFrame>
    </div>
  );
}
