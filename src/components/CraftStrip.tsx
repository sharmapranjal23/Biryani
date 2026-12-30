"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CRAFT_STEPS } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export function CraftStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;

      const getTravelDistance = () => {
        return Math.max(0, track.scrollWidth - viewport.clientWidth);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${Math.max(1200, getTravelDistance() + 600)}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }
          },
        },
      });

      tl.to(
        track,
        {
          x: () => -getTravelDistance(),
          ease: "none",
        },
        0
      );

      // Inner-image horizontal parallax inside each card's overflow-hidden container
      const innerImages = gsap.utils.toArray<HTMLElement>(".craft-parallax-img");
      if (innerImages.length > 0) {
        tl.fromTo(
          innerImages,
          { xPercent: -12, scale: 1.26 },
          { xPercent: 12, scale: 1.26, ease: "none" },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative flex h-screen w-full flex-col justify-center overflow-hidden border-t border-[#F5EFE6]/12 bg-[#0D0D0D] py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#F5EFE6]/12 pb-6 md:mb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-medium tracking-[0.34em] text-[#D4A359] uppercase">
              FOUR-STEP CRAFT
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#F5EFE6] sm:text-5xl">
              From Clay to Ember
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <p className="max-w-sm text-xs leading-relaxed text-[#8A857D] md:text-right">
              Every handi passes through four unhurried stages before the dough
              seal is broken at your table.
            </p>
            {/* Horizontal progress hairline */}
            <div className="relative h-[2px] w-36 bg-[#F5EFE6]/12">
              <span
                ref={progressBarRef}
                style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
                className="absolute inset-0 block bg-[#D4A359]"
              />
            </div>
          </div>
        </div>

        {/* Pinned Horizontal Viewport + Track */}
        <div ref={viewportRef} className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-5 will-change-transform sm:gap-7"
          >
            {CRAFT_STEPS.map((step) => (
              <article
                key={step.index}
                className="group relative flex w-[82vw] shrink-0 flex-col border border-[#F5EFE6]/12 bg-[#050505] p-5 transition-colors duration-500 hover:border-[#D4A359]/45 sm:w-[420px] md:w-[440px] lg:w-[460px]"
              >
                <div className="mb-4 flex items-baseline justify-between">
                  <span className="font-serif text-4xl font-light text-[#D4A359]">
                    {step.index}
                  </span>
                  <span className="text-[10px] tracking-[0.26em] text-[#8A857D] uppercase">
                    {step.duration}
                  </span>
                </div>

                {/* Overflow-hidden container for inner-image horizontal parallax */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0D0D] sm:aspect-[5/4]">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="craft-parallax-img h-full w-full object-cover will-change-transform"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                </div>

                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-[9px] tracking-[0.3em] text-[#D4A359] uppercase">
                      {step.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-serif text-3xl font-normal text-[#F5EFE6]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#8A857D]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
