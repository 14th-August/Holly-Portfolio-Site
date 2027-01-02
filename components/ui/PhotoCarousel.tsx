"use client";

import { useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import type { Photo } from "@/utils/site";

const INTERVAL_MS = 4000;

/* Fills its parent and swipes left to the next photo every 4 seconds, looping.
   Visitors can also drag it. It pauses while hovered, and doesn't move by
   itself for visitors who have reduced motion turned on. */
export default function PhotoCarousel({
  images,
  sizes = "(max-width: 768px) 100vw, (max-width: 1400px) 50vw, 640px",
}: {
  images: Photo[];
  sizes?: string;
}) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, duration: 40 });

  useEffect(() => {
    if (!embla) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = embla.rootNode();
    let timer: number | undefined;
    // The cursor may already be over the photo when this runs
    let hovered =
      window.matchMedia("(hover: hover)").matches && root.matches(":hover");
    const stop = () => window.clearInterval(timer);
    const start = () => {
      stop();
      if (hovered) return;
      timer = window.setInterval(() => embla.scrollNext(), INTERVAL_MS);
    };

    // Mouse only: a tap also counts as "enter" but may never "leave", which
    // would stop the slideshow for good on phones
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hovered = true;
      stop();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hovered = false;
      start();
    };

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    // Dragging restarts the wait, so a photo never changes right after a drag
    embla.on("pointerDown", stop).on("pointerUp", start);
    start();

    return () => {
      stop();
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      embla.off("pointerDown", stop).off("pointerUp", start);
    };
  }, [embla]);

  return (
    <div ref={emblaRef} className="h-full cursor-grab overflow-hidden active:cursor-grabbing">
      <div className="flex h-full touch-pan-y">
        {images.map(({ src, focus = "50% 0%" }) => (
          <div key={src} className="relative h-full flex-[0_0_100%]">
            <Image
              src={src}
              alt=""
              fill
              loading="eager"
              draggable={false}
              sizes={sizes}
              className="select-none object-cover"
              style={{ objectPosition: focus }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
