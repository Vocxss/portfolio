"use client";

import { ArrowRight, Equal } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const updateIsMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    updateIsMobile();
    window.addEventListener("resize", updateIsMobile);
    return () => window.removeEventListener("resize", updateIsMobile);
  }, []);

  const MobileNavbar = () => {};

  return (
    <div>
      {open && (
        <div className="fixed top-0 py-24 right-0 bg-black p-8 flex flex-col justify-between items-center z-40 w-screen min-h-screen font-sans uppercase">
          <Link
            href={"/"}
            className="text-4xl group flex gap-4 items-center hover:text-primary"
          >
            <p>Home</p>
            <span className="group-hover:block hidden">
              <ArrowRight width={40} height={40} />
            </span>
          </Link>
          <Link
            href={"/about"}
            className="text-4xl group flex gap-4 items-center hover:text-primary"
          >
            <p>About</p>
            <span className="group-hover:block hidden">
              <ArrowRight width={40} height={40} />
            </span>
          </Link>
          <Link
            href={"/works"}
            className="text-4xl group flex gap-4 items-center hover:text-primary"
          >
            <p>Work</p>
            <span className="group-hover:block hidden">
              <ArrowRight width={40} height={40} />
            </span>
          </Link>
        </div>
      )}
      <div className="fixed top-4 right-1/2 translate-x-1/2 font-sans gap-6 flex items-center z-50">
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
