import SmoothScroll from "@/components/SmoothScroll";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Metadata } from "next";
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
  title: "ZIFH - Tsaqif",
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
      <body className="min-h-full bg-background">
        <Navbar />
        <SmoothScroll>
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
