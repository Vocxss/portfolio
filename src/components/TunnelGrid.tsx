import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const TunnelScroll = ({
  children,
  totalFrames,
  imageSrc,
}: {
  children: React.ReactNode;
  totalFrames: number;
  imageSrc: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    canvas.width = 1920;
    canvas.height = 1080;

    const images: HTMLImageElement[] = [];
    const airbnb = { frame: 0 };

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const frameIndex = String(i).padStart(5, "0");
      img.src = `${imageSrc}/frame_${frameIndex}.webp`;
      images.push(img);
    }

    images[0].onload = () => {
      context.drawImage(images[0], 0, 0, canvas.width, canvas.height);
    };

    const render = () => {
      const currentImg = images[Math.floor(airbnb.frame)];
      if (currentImg && currentImg.complete) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(currentImg, 0, 0, canvas.width, canvas.height);
      }
    };

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "+=500%",
      scrub: 1,
      pin: true,
      onUpdate: (self) => {
        airbnb.frame = self.progress * (totalFrames - 1);
        render();
      },
    });

    return () => {
      st.kill();
    };
  }, [totalFrames, imageSrc]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full object-cover bg-background -z-10"
      />
      <div className="relative z-10 2xl:px-24 py-24">{children}</div>
    </div>
  );
};

export default TunnelScroll;
