"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUpRight, Equal } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(useGSAP);

export const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      gsap.set(".nav", { yPercent: -100 });
    },
    { scope: containerRef },
  );

  const navbarAnimationIn = contextSafe(() => {
    gsap.to(".nav", {
      yPercent: 0,
      duration: 0.6,
      ease: "power4.out",
    });
  });

  const navbarAnimationOut = contextSafe(() => {
    gsap.to(".nav", {
      yPercent: -100,
      duration: 0.6,
      ease: "power4.out",
    });
  });

  useEffect(() => {
    if (open) navbarAnimationIn();
    else navbarAnimationOut();
  }, [open]);

  useEffect(() => {
    const updateIsMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    updateIsMobile();
    window.addEventListener("resize", updateIsMobile);
    return () => window.removeEventListener("resize", updateIsMobile);
  }, []);

  return (
    <div ref={containerRef}>
      <div className="nav fixed top-0 py-24 right-0 bg-black p-8 flex flex-col justify-between items-center z-39 w-screen min-h-screen font-sans uppercase">
        <Link
          href={"/"}
          className="text-4xl group flex gap-4 items-center hover:text-primary"
          onClick={() => setOpen(!open)}
        >
          <p>Home</p>
          <span className="group-hover:block hidden">
            <ArrowUpRight width={40} height={40} />
          </span>
        </Link>
        <Link
          href={"/about"}
          className="text-4xl group flex gap-4 items-center hover:text-primary"
          onClick={() => setOpen(!open)}
        >
          <p>About</p>
          <span className="group-hover:block hidden">
            <ArrowUpRight width={40} height={40} />
          </span>
        </Link>
        <Link
          href={"/works"}
          className="text-4xl group flex gap-4 items-center hover:text-primary"
          onClick={() => setOpen(!open)}
        >
          <p>Work</p>
          <span className="group-hover:block hidden">
            <ArrowUpRight width={40} height={40} />
          </span>
        </Link>
      </div>
      <div className="navbar mix-blend-difference fixed top-4 right-1/2 translate-x-1/2 font-sans gap-6 flex items-center z-40">
        <h2 className="font-bold font-mono">ZIF.H</h2>
        <button onClick={() => setOpen(!open)}>
          <Equal className="size-7 cursor-pointer" />
        </button>
        <button className=" px-3 bg-white  uppercase text-black font-bold cursor-pointer">
          Let's Talk
        </button>
      </div>
    </div>
  );
};
