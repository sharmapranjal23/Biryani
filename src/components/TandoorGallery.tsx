"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TANDOOR_GALLERY } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export function TandoorGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const frames = frameRefs.current.filter(Boolean);
      if (frames.length === 0) return;

      gsap.fromTo(
        frames,
        { clipPath: "inset(100% 0% 0% 0%)", y: 28 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          stagger: 0.16,
          duration: 1.05,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 74%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-[#F5EFE6]/12 bg-[#050505] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-medium tracking-[0.34em] text-[#D4A359] uppercase">
              BABUL WOOD &amp; WHITE CHARCOAL
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[#F5EFE6] sm:text-5xl">
              From the Clay Pit
            </h2>
          </div>
          <span className="text-[10px] tracking-[0.28em] text-[#8A857D] uppercase">
            480°C LIVE HEARTH
          </span>
        </div>

        {/* 3 Tall Editorial Cards with Staggered Curtain Reveal */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TANDOOR_GALLERY.map((card, idx) => (
            <article
              key={card.id}
              className="group relative flex flex-col overflow-hidden border border-[#F5EFE6]/12 bg-[#0D0D0D]"
            >
              <div
                ref={(el) => {
                  frameRefs.current[idx] = el;
                }}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#050505] will-change-transform"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent" />
                <span className="absolute top-5 left-5 font-serif text-2xl font-light text-[#D4A359]">
                  0{idx + 1}
                </span>
              </div>

              <div className="relative flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-[9px] tracking-[0.28em] text-[#D4A359] uppercase">
                    {card.subtitle}
                  </p>
                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-3xl font-normal text-[#F5EFE6]">
                      {card.title}
                    </h3>
                    <span className="font-sans text-sm font-medium text-[#D4A359]">
                      {card.price}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#8A857D]">
                    {card.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
