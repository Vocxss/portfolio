import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    document.body.style.cursor = 'none';
    const xTo = gsap.quickTo(cursorRef.current, 'x', { duration: 0.1, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorRef.current, 'y', { duration: 0.1, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handleMouseEnterInteractive = () => {
      gsap.to(cursorRef.current, {
        scale: 2.5,
        duration: 0.15,
      });
    };

    const handleMouseEnterImageInteractive = () => {
      gsap.to(cursorRef.current, {
        scale: 5,
        duration: 0.15,
      });
    };

    const handleMouseLeaveInteractive = () => {
      gsap.to(cursorRef.current, {
        scale: 1,
        duration: 0.15,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    const interactiveElements = document.querySelectorAll('button, a');
    interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnterInteractive);
        el.addEventListener('mouseleave', handleMouseLeaveInteractive);
    });
    
    
    return () => {
        document.body.style.cursor = "auto";
      window.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnterInteractive);
        el.removeEventListener('mouseleave', handleMouseLeaveInteractive);
      });
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-10 h-10 bg-white mix-blend-difference border-2 border-black z-9999 pointer-events-none -translate-x-1/2 -translate-y-1/2"
    />
  );
};

export default CustomCursor;