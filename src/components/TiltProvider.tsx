"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function TiltProvider({children}: {children: React.ReactNode}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const reset = () => {
      gsap.to(card, {
        translateX: 0,
        translateY: 0,
        duration: 0.2,
        ease: "none",
      });
    };

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const relativeX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const relativeY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    const moveX = relativeX * 20;
    const moveY = relativeY * 20;

      gsap.to(card, {
        translateX: moveX,
        translateY: moveY,
        duration: 0.2,
        ease: "none",
      });
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", reset);

    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="perspective-1000"
      style={{ transformStyle: "preserve-3d" }}
    >
        {children}
    </div>
  );
}