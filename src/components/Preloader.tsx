"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PreloaderProps {
  onCurtainStart?: () => void;
  onComplete?: () => void;
}

export function Preloader({ onCurtainStart, onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const steamRefs = useRef<(SVGPathElement | null)[]>([]);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      // Continuous GSAP rising steam path animation on the handi SVG
      steamRefs.current.forEach((pathEl, idx) => {
        if (!pathEl) return;
        const length = pathEl.getTotalLength();
        gsap.set(pathEl, {
          strokeDasharray: `${length * 0.55} ${length}`,
          strokeDashoffset: length,
          opacity: 0,
          y: 4,
        });

        gsap.to(pathEl, {
          strokeDashoffset: -length * 0.65,
          y: -14,
          keyframes: [
            { opacity: 0.85, duration: 0.9 },
            { opacity: 0, duration: 1.1 },
          ],
          duration: 2.0,
          delay: idx * 0.45,
          repeat: -1,
          ease: "power1.inOut",
        });
      });

      if (counterRef.current) {
        counterRef.current.textContent = "0";
      }

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setDone(true);
          ScrollTrigger.refresh();
          onComplete?.();
        },
      });

      tl.to(counterRef.current, {
        innerText: 100,
        duration: 1.65,
        snap: { innerText: 1 },
        ease: "power2.inOut",
      })
        .to(
          contentRef.current,
          {
            y: -26,
            opacity: 0,
            duration: 0.45,
            ease: "power3.in",
          },
          "+=0.08"
        )
        .add(() => {
          onCurtainStart?.();
        }, "-=0.05")
        .to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 1.1,
            ease: "power4.inOut",
          },
          "<"
        );
    }, containerRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, [onCurtainStart, onComplete]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] text-[#F5EFE6]"
    >
      <div className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(212,163,89,0.14)_0%,transparent_70%)] blur-2xl" />

      <div ref={contentRef} className="relative flex flex-col items-center gap-7">
        {/* Minimal gold handi (clay pot) SVG with continuous GSAP steam paths */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          <svg
            viewBox="0 0 96 96"
            fill="none"
            className="h-24 w-24 overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              ref={(el) => {
                steamRefs.current[0] = el;
              }}
              d="M36 33 C33 25, 40 19, 36 10"
              stroke="#D4A359"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              ref={(el) => {
                steamRefs.current[1] = el;
              }}
              d="M48 31 C52 22, 44 16, 48 6"
              stroke="#D4A359"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <path
              ref={(el) => {
                steamRefs.current[2] = el;
              }}
              d="M60 33 C63 25, 56 19, 60 10"
              stroke="#D4A359"
              strokeWidth="1.25"
              strokeLinecap="round"
            />

            {/* Handi lid knob & dome */}
            <circle cx="48" cy="36" r="2.5" stroke="#D4A359" strokeWidth="1.25" />
            <path
              d="M31 44 C33 39, 40 38, 48 38 C56 38, 63 39, 65 44"
              stroke="#D4A359"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            {/* Handi rim */}
            <path
              d="M27 46 L69 46"
              stroke="#D4A359"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Clay pot vessel */}
            <path
              d="M29 46 C23 54, 23 70, 34 77 C39 80, 57 80, 62 77 C73 70, 73 54, 67 46"
              stroke="#D4A359"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M30 50 C40 52, 56 52, 66 50"
              stroke="rgba(212, 163, 89, 0.45)"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
          </svg>
        </div>

        {/* Smooth GSAP-snapped serif counter */}
        <div className="flex items-baseline font-serif text-6xl font-light tracking-tight text-[#F5EFE6] sm:text-7xl">
          <span ref={counterRef}>0</span>
          <span className="ml-1 text-4xl text-[#D4A359] sm:text-5xl">%</span>
        </div>

        <p className="text-[11px] font-medium tracking-[0.38em] text-[#D4A359] uppercase">
          LIFTING THE LID
        </p>
      </div>
    </div>
  );
}
