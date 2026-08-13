import { ChevronRight, Plus, Terminal } from "lucide-react";
import Image from "next/image";

const AboutSection = () => {
  return (
    <section className="flex gap-24 items-center flex-1">
      <div>
        <div className="flex flex-col gap-4">
          <p className="flex gap-4 items-center text-lg font-medium">
            <span>
              <Terminal className="size-8 text-primary" />
            </span>
            who i am
          </p>
          <h2 className="text-transparent [-webkit-text-stroke:0.5px_#fff] text-6xl font-black">
            i'm Muh Tsaqif
          </h2>
          <p className="font-bold text-lg">
            frontend developer with a strong interest in
            <span className="text-primary"> UI/UX</span>,{" "}
            <span className="text-primary">visual design</span>, and
            <span className="text-primary"> interactive web experiences</span>
          </p>
          <div className="flex border border-primary">
            <div className="flex flex-col w-1/2">
              <div className="flex gap-4 items-center py-8 pr-8 pl-4 border-b border-primary">
                <span>
                  <Plus className="size-8 text-primary" />
                </span>
                <div>
                  <p className="text-primary text-xl font-bold">experience</p>
                  <p className="text-lg">3+ years</p>
                </div>
              </div>
              <div className="flex gap-4 items-center py-8 pr-8 pl-4">
                <span>
                  <Plus className="size-8 text-primary" />
                </span>
                <div>
                  <p className="text-primary text-xl font-bold">
                    style interest
                  </p>
                  <p className="text-lg">brutalism & minimalist</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col p-8 border-l border-primary">
              <p className="text-primary text-xl font-bold mb-4">what i do</p>
              <p className="flex gap-2 items-center mb-2">
                <ChevronRight className="size-8 text-primary" />
                web design & development
              </p>
              <p className="flex gap-2 items-center mb-2">
                <ChevronRight className="size-8 text-primary" />
                mobile app design
              </p>
              <p className="flex gap-2 items-center mb-2">
                <ChevronRight className="size-8 text-primary" />
                graphic design
              </p>
              <p className="flex gap-2 items-center">
                <ChevronRight className="size-8 text-primary" />
                motion design
              </p>
            </div>
          </div>
        </div>
      </div>
      <Image
        src={"/face-model.webp"}
        alt=""
        width={450}
        height={450}
        loading="eager"
      />
    </section>
  );
};

const ToolkitSection = () => {
  return (
    <div className="flex flex-col gap-12">
      <h2 className="text-primary text-6xl font-black">my toolkit</h2>
      <div className="flex gap-8 h-full">
        <div className="bg-[url(/grid-1.webp)] flex-1 bg-primary bg-blend-multiply bg-cover bg-center flex flex-col gap-4 border-t-8 border-primary p-8">
          <h2 className="text-4xl text-transparent [-webkit-text-stroke:0.4px_#8eff01] font-black">
            web developer
          </h2>
          <ul className="text-lg font-bold">
            <li className="flex gap-2">
              <p className="text-primary">language:</p>
              <p className="font-normal">javascript + typescript</p>
            </li>
            <li className="flex gap-2">
              <p className="text-primary">framework:</p>
              <p className="font-normal">nextjs + react</p>
            </li>
            <li className="flex gap-2">
              <p className="text-primary">styling:</p>
              <p className="font-normal">tailwindcss + shadcn ui</p>
            </li>
            <li className="flex gap-2">
              <p className="text-primary">motion:</p>
              <p className="font-normal">framer motion / gsap</p>
            </li>
          </ul>
        </div>
        <div className="bg-[url(/grid-1.webp)] flex-1 bg-primary bg-blend-multiply bg-cover bg-center flex flex-col gap-4 border-t-8 border-primary p-8">
          <h2 className="text-4xl text-transparent [-webkit-text-stroke:0.4px_#8eff01] font-black">
            ui/ux designer
          </h2>
          <ul className="text-lg font-bold">
            <li className="flex gap-2">
              <p className="text-primary">design:</p>
              <p className="font-normal">figma / framer</p>
            </li>
            <li className="flex gap-2">
              <p className="text-primary">3d design:</p>
              <p className="font-normal">blender / spline</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const Page = () => {
  return (
    <div className="relative w-full h-full uppercase font-sans">
      <svg
        className="fixed top-1/2 -translate-y-1/2 h-[98%] w-[98%] right-1/2 translate-x-1/2 z-2"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <polygon
          points="0,0 0,100 100,100 100,0"
          fill="none"
          stroke="#8eff01"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative w-full h-full p-12 flex flex-col gap-24">
        <AboutSection />
        <ToolkitSection />
      </div>
    </div>
  );
};

export default Page;
