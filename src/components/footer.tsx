"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  return (
    <div className="relative w-full h-max bg-primary flex flex-col justify-between z-10">
      <div className="flex justify-between gap-24 uppercase text-black text-4xl mb-4 border-b-2 border-black p-8">
        <div className="flex flex-col gap-4">
          <Link
            href={"/"}
            className="flex gap-1 underline items-center cursor-pointer font-sans font-bold"
          >
            Home <ArrowUpRight size={40} />
          </Link>
          <Link
            href={"/about"}
            className="flex gap-1 underline items-center cursor-pointer font-sans font-bold"
          >
            About <ArrowUpRight size={40} />
          </Link>
          <Link
            href={"/work"}
            className="flex gap-1 underline items-center cursor-pointer font-sans font-bold"
          >
            Work <ArrowUpRight size={40} />
          </Link>
        </div>
        <div className="flex flex-col gap-4 mb-4 border-2">
          <Link
            href={"/"}
            className="flex gap-1 underline items-center cursor-pointer font-sans font-bold"
          >
            LinkedIn <ArrowUpRight size={40} />
          </Link>
          <Link
            href={"https://instagram.com/tsaaqifh"}
            className="flex gap-1 underline items-center cursor-pointer font-sans font-bold"
          >
            Instagram <ArrowUpRight size={40} />
          </Link>
          <Link
            href={"https://github.com/Vocxss"}
            className="flex gap-1 underline items-center cursor-pointer font-sans font-bold"
          >
            Github <ArrowUpRight size={40} />
          </Link>
        </div>
      </div>
      <div className="flex justify-between items-end px-8 pb-10">
        <div className="flex gap-8 uppercase">
          <div className="relative">
            <h2 className="absolute lg:-top-1.5 -top-1 lg:-left-1.5 -left-1 text-[12vw] leading-none font-bold font-sans text-transparent [-webkit-text-stroke:1px_#000] z-3">
              MUH
            </h2>
            <h2 className="text-[12vw] leading-none font-bold font-sans text-white z-2 relative">
              MUH
            </h2>
            <h2 className="absolute lg:-bottom-2 -bottom-1 lg:-right-2 -right-1 text-[12vw] leading-none font-bold font-sans text-transparent [-webkit-text-stroke:1px_#000] z-1">
              MUH
            </h2>
          </div>
          <div className="relative">
            <h2 className="absolute lg:-top-1.5 -top-1 lg:-left-1.5 -left-1 text-[12vw] leading-none font-bold font-sans text-transparent [-webkit-text-stroke:1px_#000] z-3">
              TSAQIF
            </h2>
            <h2 className="text-[12vw] leading-none font-bold font-sans text-white relative z-2">
              TSAQIF
            </h2>
            <h2 className="absolute lg:-bottom-2 -bottom-1 lg:-right-2 -right-1 text-[12vw] leading-none font-bold font-sans text-transparent [-webkit-text-stroke:1px_#000] z-1">
              TSAQIF
            </h2>
          </div>
        </div>
        <p className="font-sans font-bold text-black">
          2026 Muh Tsaqif. All Right Reserved
        </p>
      </div>
    </div>
  );
};
