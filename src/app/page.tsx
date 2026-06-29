import { Navbar } from "@/components/navbar";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section id="hero" className="relative xl:min-h-[85vh] 2xl:min-h-[70vh]">
      <div className="flex justify-center items-center uppercase">
        <div className="flex flex-col gap-2 w-1/4">
          <h2 className="md:text-4xl xl:text-6xl leading-18 font-sans text-primary font-black">
            Frontend Developer
          </h2>
          <p className="text-xl font-sans text-white">+ [UI/UX Designer]</p>
        </div>
        <div className="w-1/2 flex justify-center items-center">
          <Image
            className=""
            src={"/face-model.png"}
            loading="eager"
            width={400}
            height={400}
            alt="face model"
          />
        </div>
        <div className="flex flex-col gap-2 w-1/4">
          <h2 className="text-right md:text-4xl xl:text-6xl leading-18 font-sans text-primary font-black">
            Graphic Designer
          </h2>
          <p className="text-xl text-right font-sans text-white">
            + [Motion Graphics]
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 font-sans bg-primary flex items-center gap-2 text-black px-4 py-2 ">
        <p className="uppercase">See Works</p>
        <span>
          <ArrowDown size={24} />
        </span>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative flex-col gap-8 flex min-h-screen py-[22rem]"
    >
      <Image
        src={"/hand-object.png"}
        loading="eager"
        width={300}
        height={300}
        className="absolute bottom-0 left-8"
        alt=""
      />
      <Image
        src={"/hand-object.png"}
        loading="eager"
        width={300}
        height={300}
        className="absolute top-0 right-8"
        alt=""
      />
      <div className="flex flex-col gap-4 text-center">
        <h1 className="uppercase md:text-5xl 2xl:text-6xl font-sans font-black text-transparent [-webkit-text-stroke:0.5px_#ffffff]">
          I design and build websites
        </h1>
        <p className="uppercase md:text-5xl 2xl:text-6xl font-sans font-black text-primary">
          that look distinct, feel smooth,
        </p>
        <p className="uppercase md:text-5xl 2xl:text-6xl font-sans font-black text-primary">
          and stay usable
        </p>
        <Link href={"/about"} className="group relative w-fit mx-auto">
          <button className="uppercase text-xl font-sans bg-primary text-black py-2 px-6 w-fit mx-auto cursor-pointer">
            More About Me
          </button>
          <div className="group-hover:block hidden text-transparent text-xl py-2 px-6 font-sans border-2 border-white absolute -bottom-2 -right-2 w-fit bg-transparent z-[-1] cursor-pointer">
            More About Me
          </div>
          <div className="group-hover:block hidden text-transparent text-xl py-2 px-6 font-sans border-2 border-white absolute -top-2 -left-2 w-fit bg-transparent z-1 cursor-pointer">
            More About Me
          </div>
        </Link>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="relative flex flex-col gap-24 max-w-7xl m-24 2xl:mx-auto xl:my-24">
      <Navbar />
      <HeroSection />
      <AboutSection />
    </div>
  );
}
