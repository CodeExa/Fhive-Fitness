"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !sceneRef.current) return;
      
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // Deviations from center (-0.5 to 0.5)
      const xVal = (clientX / innerWidth) - 0.5;
      const yVal = (clientY / innerHeight) - 0.5;

      // Tilt angles (gently tilting up to 12 degrees)
      const tiltX = -yVal * 12;
      const tiltY = xVal * 12;

      // GSAP smooth interpolation
      gsap.to(sceneRef.current, {
        rotateX: tiltX,
        rotateY: tiltY,
        duration: 0.8,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section ref={containerRef} className="hero hero-3d-container flex items-end">
      {/* 3D Parallax Scene Wrapper */}
      <div ref={sceneRef} className="hero-3d-scene">
        {/* Background Layer (translateZ negative) */}
        <div className="hero-3d-bg" />
        
        {/* Scrim Layer for readability */}
        <div className="hero-3d-scrim" />

        {/* Foreground Content Layer (translateZ positive) */}
        <div className="hero-3d-foreground flex items-end">
          <div className="wrap hero-content">
            <div className="eyebrow">Trimurti Nagar, Nagpur</div>
            <h1>
              Train where
              <br />
              strength becomes
              <br />
              <em>a habit.</em>
            </h1>
            <p className="hero-sub">
              Fhive Fitness — The Fitness Hive. A premium strength and conditioning space built for people who show up, push hard, and get coached properly every time.
            </p>
            <div className="hero-actions">
              <a
                href="https://www.instagram.com/fhivefitness/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                Join the hive
              </a>
              <a href="#programs" className="btn btn-ghost">
                Explore programs
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-cue" />
    </section>
  );
}
