"use client";

import { useEffect, useState } from "react";

export const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);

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
    <div className="">
      <div></div>
      <div></div>
    </div>
  );
};
