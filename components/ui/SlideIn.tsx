"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useInView, type UseInViewOptions } from "framer-motion";

/* Fades its content in from the given side the first time it is scrolled into
   view. `viewport` changes when that counts as in view. `holdFor` keeps it
   hidden for that many seconds after the page loads, so it can follow another
   animation; content reached later than that fades in straight away. With
   reduced motion turned on it only fades, without moving. */
export default function SlideIn({
  from,
  viewport = { amount: 0.3 },
  holdFor = 0,
  className = "",
  children,
}: {
  from: "left" | "right";
  viewport?: UseInViewOptions;
  holdFor?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, ...viewport });
  const [held, setHeld] = useState(holdFor > 0);

  useEffect(() => {
    if (holdFor <= 0) return;
    const timer = window.setTimeout(() => setHeld(false), holdFor * 1000);
    return () => window.clearTimeout(timer);
  }, [holdFor]);

  const hidden = { opacity: 0, x: from === "left" ? -80 : 80 };

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        ref={ref}
        className={className}
        initial={hidden}
        animate={inView && !held ? { opacity: 1, x: 0 } : hidden}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
