import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  return (
    <div className="w-full h-fit bg-primary p-8 flex justify-between items-end">
      <div className="flex flex-col gap-2 uppercase">
        <div className="relative">
          <h2 className="absolute -top-2 -left-1 text-9xl font-bold font-sans text-transparent [-webkit-text-stroke:1px_#ffffff]">
            MUH
          </h2>
          <h2 className="text-9xl font-bold font-sans text-transparent [-webkit-text-stroke:1px_#ffffff]">
            MUH
          </h2>
        </div>
        <div className="relative">
          <h2 className="absolute -top-2 -left-2 text-9xl font-bold font-sans text-white">
            TSAQIF
          </h2>
          <h2 className="text-9xl font-bold font-sans text-white">TSAQIF</h2>
        </div>
      </div>
      <div className="flex flex-col gap-2 w-1/3 h-full uppercase text-black">
        <div className="flex items-center justify-between">
          <Link
            href={"/"}
            className="flex gap-1 underline items-center cursor-pointer font-sans font-bold"
          >
            LinkedIn <ArrowUpRight />
          </Link>
          <Link
            href={"https://instagram.com/tsaaqifh"}
            className="flex gap-1 underline items-center cursor-pointer font-sans font-bold"
          >
            Instagram <ArrowUpRight />
          </Link>
          <Link
            href={"https://github.com/Vocxss"}
            className="flex gap-1 underline items-center cursor-pointer font-sans font-bold"
          >
            Github <ArrowUpRight />
          </Link>
        </div>
        <p className="font-sans font-bold">
          2026 Muh Tsaqif. All Right Reserved
        </p>
      </div>
    </div>
  );
};
