"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LenisContext } from "@/lib/lenisContext";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Inner component rendered *inside* <ReactLenis> so that useLenis()
 * correctly reads the Lenis instance from its context.
 */
function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenis = useLenis(); // works because we're inside <ReactLenis>

  useEffect(() => {
    if (!lenis) return;
    lenis.start();
  }, [lenis]);

  return (
    <LenisContext.Provider value={lenis ?? null}>
      {children}
    </LenisContext.Provider>
  );
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    // Prevent GSAP from skipping ahead on dropped frames.
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(update);

    // Recalculate all ScrollTrigger positions after Lenis initializes.
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        autoRaf: false,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        smoothWheel: true,
      }}
    >
      <LenisProvider>{children}</LenisProvider>
    </ReactLenis>
  );
}
