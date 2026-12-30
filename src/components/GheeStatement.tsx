"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FEATURE_MEDIA } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS = [
  { text: "Butter.", gold: false },
  { text: "Ghee.", gold: true },
  { text: "Patience.", gold: false },
];

export function GheeStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Full-bleed ghee background scales smoothly 1.15 -> 1 on scroll
      if (bgImgRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { scale: 1.15 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Flanking floating cards move at distinct vertical parallax speeds
      if (leftCardRef.current) {
        gsap.fromTo(
          leftCardRef.current,
          { y: 100 },
          {
            y: -100,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (rightCardRef.current) {
        gsap.fromTo(
          rightCardRef.current,
          { y: 160 },
          {
            y: -140,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Stagger-reveal the 3 stacked statement words with masked upward slide
      const words = wordRefs.current.filter(Boolean);
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 0.95,
            ease: "power4.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 68%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden border-t border-[#F5EFE6]/12 bg-[#050505] py-28"
    >
      {/* Dramatic Pouring Ghee Background Visual */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgImgRef}
          src={FEATURE_MEDIA.pouringGhee}
          alt="Pouring golden clarified desi ghee"
          className="h-full w-full object-cover opacity-48 will-change-transform"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,5,5,0.32)_0%,#050505_86%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-5 sm:px-10">
        {/* Left Floating Card (y: 100 -> -100) */}
        <div
          ref={leftCardRef}
          className="mb-10 hidden w-48 border border-[#F5EFE6]/15 bg-[#0D0D0D]/90 p-2.5 shadow-2xl will-change-transform lg:absolute lg:top-12 lg:left-14 lg:mb-0 lg:block lg:w-56"
        >
          <div className="aspect-[4/5] overflow-hidden bg-[#050505]">
            <img
              src={FEATURE_MEDIA.gheeCardLeft}
              alt="Saffron ghee glistening over aged basmati"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-2.5 text-[9px] tracking-[0.26em] text-[#D4A359] uppercase">
            A2 CULTURED GHEE
          </p>
        </div>

        {/* Center Stacked Statement Typography with Masked Upward Reveal */}
        <div className="text-center">
          <p className="mb-6 text-[10px] font-medium tracking-[0.36em] text-[#D4A359] uppercase">
            THE THREE PILLARS
          </p>
          <h2 className="font-serif text-6xl leading-[0.94] font-normal tracking-[-0.02em] text-[#F5EFE6] sm:text-8xl lg:text-[124px]">
            {STATEMENT_WORDS.map((item, idx) => (
              <span key={item.text} className="block overflow-hidden py-1">
                <span
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  className={`inline-block will-change-transform ${
                    item.gold ? "italic text-[#D4A359]" : ""
                  }`}
                >
                  {item.text}
                </span>
              </span>
            ))}
          </h2>
          <p className="mx-auto mt-8 max-w-md text-xs leading-relaxed text-[#8A857D] sm:text-sm">
            Clarified slow over copper until nutty and amber, then poured warm
            over parboiled basmati right before the wheat parda seals.
          </p>
        </div>

        {/* Right Floating Card (y: 160 -> -140) */}
        <div
          ref={rightCardRef}
          className="mt-10 hidden w-48 border border-[#F5EFE6]/15 bg-[#0D0D0D]/90 p-2.5 shadow-2xl will-change-transform lg:absolute lg:right-14 lg:bottom-8 lg:mt-0 lg:block lg:w-56"
        >
          <div className="aspect-[4/5] overflow-hidden bg-[#050505]">
            <img
              src={FEATURE_MEDIA.gheeCardRight}
              alt="Velvety makhani reduction"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-2.5 text-[9px] tracking-[0.26em] text-[#D4A359] uppercase">
            VELVET REDUCTION
          </p>
        </div>
      </div>
    </section>
  );
}
