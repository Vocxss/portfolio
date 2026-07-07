import Waves from "@/components/Waves";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";
import { JetBrains_Mono, Space_Mono } from "next/font/google";
import { cn } from "../lib/utils";
import "./globals.css";

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-sans",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Tsaqif | Frontend Developer & Graphic Designer",
  description:
    "A 19 y.o frontend developer and graphic designer from Indonesia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark",
        "antialiased",
        spaceMono.variable,
        jetBrainsMono.variable,
      )}
    >
      <body className="min-h-full">
        <div className="fixed top-0 right-1/2 translate-x-1/2 -z-1 w-[1920px] h-[1080px]">
          <Waves
            lineColor="#305600"
            backgroundColor="transparent"
            waveSpeedX={0.02}
            waveSpeedY={0.05}
            waveAmpX={45}
            waveAmpY={30}
            friction={0.8}
            tension={0.035}
            maxCursorMove={200}
            xGap={28}
            yGap={70}
          />
        </div>
        {/* <Image
          src={"/grid-2.png"}
          className="fixed top-0 w-screen object-cover -z-1"
          loading="eager"
          width={1920}
          height={1080}
          alt="grid-2"
        /> */}
        {children}
        <Footer />
      </body>
    </html>
  );
}
