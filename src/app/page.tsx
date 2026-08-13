"use client";
import CustomCursor from "@/components/CustomCursor";
import DecryptedText from "@/components/DecryptedText";
import TiltProvider from "@/components/TiltProvider";
import TunnelScroll from "@/components/TunnelGrid";
import { Button } from "@/components/ui/button";
import Shuffle from "@/components/ui/shuffleText";
import { useLenis } from "@/lib/lenisContext";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LoaderSection } from "./loader";

const HeroSection = () => {
  return (
    <TiltProvider>
      <section id="hero" className="relative xl:min-h-[85vh] 2xl:min-h-[70vh]">
        <div className="flex flex-col items-center gap-32 uppercase">
          <div className="">
            <Shuffle
              className="text-primary w-full text-center lg:text-8xl text-6xl font-sans font-black"
              text="Muh Tsaqif"
              shuffleDirection="down"
              duration={0.8}
              animationMode="evenodd"
              shuffleTimes={1}
              ease="power3.out"
              stagger={0.1}
              threshold={0.1}
              triggerOnce={true}
              triggerOnHover={false}
              respectReducedMotion={true}
              loop
              loopDelay={2}
            />
          </div>
          <div className="2xl:w-4/5 w-[85%] mx-auto flex justify-between items-end">
            <div className="flex flex-col gap-4">
              <DecryptedText
                speed={100}
                maxIterations={20}
                className="md:text-2xl lg:text-5xl font-sans font-bold"
                encryptedClassName="md:text-2xl lg:text-5xl font-sans font-bold"
                text="Frontend"
                revealDirection="start"
                sequential={false}
                useOriginalCharsOnly
                animateOn="inViewHover"
              />
              <DecryptedText
                speed={100}
                maxIterations={20}
                className="mt-2 md:text-2xl lg:text-5xl font-sans font-bold text-transparent [-webkit-text-stroke:0.3px_#fff]"
                encryptedClassName="mt-2 md:text-2xl lg:text-5xl font-sans font-bold text-transparent [-webkit-text-stroke:0.3px_#fff]"
                text="Developer"
                revealDirection="start"
                sequential={false}
                useOriginalCharsOnly
                animateOn="inViewHover"
              />
            </div>
            <Image
              className="lg:w-1/5 w-1/4 aspect-auto object-cover absolute bottom-[45%] 2xl:bottom-1/2 translate-y-1/2 right-1/2 translate-x-1/2"
              src={"/face-model.webp"}
              loading="eager"
              width={720}
              height={720}
              alt="face model"
            />
            <div className="flex flex-col gap-4 text-end">
              <DecryptedText
                speed={100}
                maxIterations={20}
                className="md:text-2xl lg:text-5xl font-sans font-bold"
                encryptedClassName="md:text-2xl lg:text-5xl font-sans font-bold"
                text="UI/UX"
                revealDirection="start"
                sequential={false}
                useOriginalCharsOnly
                animateOn="inViewHover"
              />
              <DecryptedText
                speed={100}
                maxIterations={20}
                className="mt-2 md:text-2xl lg:text-5xl font-sans font-bold text-transparent [-webkit-text-stroke:0.3px_#fff]"
                encryptedClassName="mt-2 md:text-2xl lg:text-5xl font-sans font-bold text-transparent [-webkit-text-stroke:0.3px_#fff]"
                text="Designer"
                revealDirection="start"
                sequential={false}
                useOriginalCharsOnly
                animateOn="inViewHover"
              />
            </div>
          </div>
        </div>
      </section>
    </TiltProvider>
  );
};

const AboutSection = () => {
  return (
    <TiltProvider>
      <section
        id="about"
        className="relative flex-col gap-8 flex min-h-screen py-[22rem]"
      >
        <Image
          src={"/hand-object.webp"}
          loading="eager"
          width={300}
          height={300}
          className="absolute bottom-0 left-8"
          alt=""
        />
        <Image
          src={"/hand-object.webp"}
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
    </TiltProvider>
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
    <section className="flex gap-16 uppercase font-sans">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium w-max">ZIFH - #4</p>
        <div className="flex gap-9">
          <h2 className="w-4 wrap-break-word font-black text-transparent text-6xl leading-16 [-webkit-text-stroke:0.3px_#fff]">
            featured
          </h2>
          <h2 className="w-4 wrap-break-word font-black text-primary text-6xl leading-16">
            works
          </h2>
        </div>
      </div>
      <div className="w-full aspect-auto bg-primary"></div>
    </section>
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
  const [showLoader, setShowLoader] = useState(true);
  const lenis = useLenis();

  const handleLoadingComplete = () => {
    sessionStorage.setItem("loaderShown", "true");
    setShowLoader(false);
  };

  useEffect(() => {
    if (sessionStorage.getItem("loaderShown")) {
      setShowLoader(false);
    }
  }, [showLoader]);

  useEffect(() => {
    if (!showLoader) {
      lenis?.start();
    }
  }, [showLoader, lenis]);

  return (
    <div className="relative flex flex-col gap-24 mb-24">
      <CustomCursor />
      {showLoader && <LoaderSection onComplete={handleLoadingComplete} />}
      <div className="relative z-10text-white">
        <div className="">
          <TunnelScroll imageSrc="/d" totalFrames={180}>
            <HeroSection />
          </TunnelScroll>
        </div>
        <TunnelScroll imageSrc="/t" totalFrames={300}>
          <AboutSection />
        </TunnelScroll>
        <ProjectSection />
        <CTA />
      </div>
    </div>
  );
}
