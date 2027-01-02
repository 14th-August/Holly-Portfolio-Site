"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

/* Elfsight widget with a stand-in. The children show until the widget has drawn
   something, so the page is never left empty while it loads, if it is blocked,
   or once the plan's monthly views run out (Elfsight then shows nothing). */
export default function ElfsightWidget({ appId, children }: { appId: string; children: React.ReactNode }) {
  const widget = useRef<HTMLDivElement>(null);
  const [isShowing, setIsShowing] = useState(false);

  useEffect(() => {
    if (!widget.current) return;
    const observer = new ResizeObserver(([entry]) => setIsShowing(entry.contentRect.height > 50));
    observer.observe(widget.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
      <div ref={widget}>
        {/* Lazy: a view only counts once the visitor gets near the section */}
        <div className={`elfsight-app-${appId}`} data-elfsight-app-lazy="" />
      </div>
      <div hidden={isShowing}>{children}</div>
    </>
  );
}
