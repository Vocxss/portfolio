"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/lib/lenisContext";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const LoaderSection = ({ onComplete }: { onComplete: () => void }) => {
  const [percentage, setPercentage] = useState(0);
  const [hide, setHide] = useState(false);
  const container = useRef(null);
  const counter = useRef({ value: 0 });

  useEffect(() => {
    const tween = gsap.to(counter.current, {
      value: 100,
      duration: 5,
      ease: "power4.out",
      onUpdate: () => {
        setPercentage(Math.floor(counter.current.value));
      },
    });
    return () => {
      tween.kill();
    };
  }, []);

  const { contextSafe } = useGSAP({ scope: container });

  const animateOut = contextSafe(() => {
    gsap.to(container.current, {
      yPercent: -100,
      duration: 1.2,
      ease: "power4.inOut",
      onComplete: () => {
        setHide(true);
        onComplete?.();
        ScrollTrigger.refresh();
      },
    });
  });

  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    lenis.stop();

    return () => {
      lenis.start();
    };
  }, [lenis]);

  useEffect(() => {
    if (percentage >= 100) {
      animateOut();
      lenis?.start();
    }
  }, [percentage, lenis, animateOut]);

  useGSAP(
    () => {
      gsap.fromTo(
        ".down",
        {
          color: "transparent",
          delay: 1,
          stagger: { amount: 0.5 },
          repeat: -1,
          repeatDelay: 1,
          yoyo: true,
          ease: "none",
        },
        {
          color: "#fff",
          delay: 1,
          stagger: { amount: 0.5 },
          repeat: -1,
          repeatDelay: 1,
          yoyo: true,
          ease: "none",
        },
      );

      gsap.fromTo(
        ".up",
        {
          color: "transparent",
          delay: 1,
          stagger: { amount: 0.5, from: "end" },
          repeat: -1,
          repeatDelay: 1,
          yoyo: true,
          ease: "none",
        },
        {
          color: "#fff",
          delay: 1,
          stagger: { amount: 0.5, from: "end" },
          repeat: -1,
          repeatDelay: 1,
          yoyo: true,
          ease: "none",
        },
      );
    },
    { scope: container },
  );

  return (
    <div
      ref={container}
      className={`${hide ? "hidden" : ""} fixed inset-0 z-50 bg-black flex justify-between items-center uppercase font-sans font-black text-[6vw] p-12`}
    >
      <div className="flex flex-col justify-between">
        <p className="down [-webkit-text-stroke:0.5px_#fff]">loading</p>
        <p className="down [-webkit-text-stroke:0.5px_#fff]">loading</p>
        <p className="down [-webkit-text-stroke:0.5px_#fff]">loading</p>
        <p className="down [-webkit-text-stroke:0.5px_#fff]">loading</p>
        <p className="down [-webkit-text-stroke:0.5px_#fff]">loading</p>
      </div>
      <div className="flex flex-col justify-between">
        <p
          className={`percentage ${percentage >= 100 ? "text-primary" : "text-white"}`}
        >
          {percentage}%
        </p>
      </div>
      <div className="flex flex-col justify-between">
        <p className="up [-webkit-text-stroke:0.5px_#fff]">loading</p>
        <p className="up [-webkit-text-stroke:0.5px_#fff]">loading</p>
        <p className="up [-webkit-text-stroke:0.5px_#fff]">loading</p>
        <p className="up [-webkit-text-stroke:0.5px_#fff]">loading</p>
        <p className="up [-webkit-text-stroke:0.5px_#fff]">loading</p>
      </div>
    </div>
  );
};
