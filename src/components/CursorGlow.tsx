"use client";
import { useEffect, useRef } from "react";

/** A soft spotlight that follows the cursor on mouse devices. Disabled for touch & reduced motion. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, x = 0, y = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { if (ref.current) ref.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`; });
    };
    window.addEventListener("pointermove", move, { passive: true });
    if (ref.current) ref.current.style.opacity = "1";
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div ref={ref} className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-700 [background:radial-gradient(circle,rgb(var(--accent)/0.07),transparent_60%)]" />
    </div>
  );
}
