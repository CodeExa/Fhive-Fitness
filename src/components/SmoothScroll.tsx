"use client";

import { useEffect, useRef, ReactNode } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // ── Global smooth anchor scroll ──────────────────────────────────────
    // Intercept ALL clicks on <a href="#..."> links and route through Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Walk up the DOM tree in case the click lands on a child element (e.g. icon inside a link)
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      const sectionId = href.slice(1); // strip the '#'
      if (!sectionId) return; // bare '#' → skip

      const section = document.getElementById(sectionId);
      if (!section) return;

      e.preventDefault();

      // Lenis scrollTo with premium easing
      lenis.scrollTo(section, {
        duration: 1.6,
        easing: (t: number) => {
          // Expo ease-out — fast start, silky deceleration
          return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        },
        offset: -80, // account for fixed navbar height
      });
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });

    // ── Button click ripple effect ───────────────────────────────────────
    const handleButtonRipple = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest(".btn") as HTMLElement | null;
      if (!btn) return;

      // Create ripple circle
      const ripple = document.createElement("span");
      ripple.className = "btn-ripple";

      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
      `;

      btn.appendChild(ripple);

      // Remove ripple after animation completes
      ripple.addEventListener("animationend", () => ripple.remove());
    };

    document.addEventListener("click", handleButtonRipple);

    return () => {
      lenis.destroy();
      document.removeEventListener("click", handleAnchorClick, { capture: true });
      document.removeEventListener("click", handleButtonRipple);
    };
  }, []);

  return <>{children}</>;
}
