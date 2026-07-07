import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section id="hero" className="relative xl:min-h-[85vh] 2xl:min-h-[70vh]">
      <div className="flex flex-col gap-8 uppercase">
        <div className="">
          <h1 className="text-transparent [-webkit-text-stroke:0.7px_#fff] mb-1 text-xl font-sans font-black">
            I'M
          </h1>
          <h1 className="text-primary text-6xl font-sans font-black">
            Muh Tsaqif
          </h1>
        </div>
        <div className="w-full flex justify-between items-end">
          <h2 className="md:text-lg xl:text-xl font-sans font-bold">
            Frontend Developer
          </h2>
          <Image
            className="absolute bottom-0 right-1/2 translate-x-1/2"
            src={"/face-model.png"}
            loading="eager"
            width={350}
            height={350}
            alt="face model"
          />
          <h2 className="md:text-lg xl:text-xl font-sans font-bold">
            UI/UX Designer
          </h2>
        </div>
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
          that look bold, feel smooth,
        </p>
        <p className="uppercase md:text-5xl 2xl:text-6xl font-sans font-black text-primary">
          and stay usable
        </p>
        <Link href={"/about"}>
          <Button variant="default" text="More About Me" />
        </Link>
      </div>
    </section>
  );
};

const ProjectSection = () => {
  const Projects = [
    {
      name: "",
      image: "",
      description: "",
      techs: [""],
      link: [""],
    },
  ];

  return (
    <div className="flex gap-16 uppercase font-sans">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium w-max">ZIFH - #4</p>
        <div className="flex gap-9">
          <h2 className="w-4 wrap-break-word font-black text-transparent text-6xl leading-16 [-webkit-text-stroke:1px_#fff]">
            featured
          </h2>
          <h2 className="w-4 wrap-break-word font-black text-primary text-6xl leading-16">
            works
          </h2>
        </div>
      </div>
      <div className="w-full aspect-auto bg-primary"></div>
    </div>
  );
};

const CTA = () => {
  return (
    <section id="CTA" className="relative">
      <div className="flex flex-col gap-4 uppercase text-center">
        <h2 className="text-transparent text-5xl 2xl:text-7xl font-sans font-black [-webkit-text-stroke:0.5px_#ffffff]">
          Let's create something
        </h2>
        <h2 className="text-5xl 2xl:text-7xl font-sans font-black text-primary">
          That both us want!
        </h2>
        <Link href={"/contact"}>
          <Button variant="default" text="Let's Talk" />
        </Link>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="relative flex flex-col gap-24 max-w-7xl mx-24 mb-24 2xl:mx-auto">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectSection />
      <CTA />
    </div>
  );
}
