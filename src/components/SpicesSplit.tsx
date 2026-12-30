"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SPICES, FEATURE_MEDIA } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export function SpicesSplit() {
  const sectionRef = useRef<HTMLElement>(null);
  const spiceImgRef = useRef<HTMLImageElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Rotate & scale left flat-lay spice image synced to section scroll progress
      if (spiceImgRef.current) {
        gsap.fromTo(
          spiceImgRef.current,
          { rotate: -3, scale: 1 },
          {
            rotate: 3,
            scale: 1.08,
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

      // Highlight each spice row in gold & slide right as it passes viewport center
      rowRefs.current.forEach((row) => {
        if (!row) return;
        const title = row.querySelector<HTMLElement>(".spice-title");
        const indexEl = row.querySelector<HTMLElement>(".spice-index");
        const noteEl = row.querySelector<HTMLElement>(".spice-note");

        const activate = () => {
          gsap.to(row, {
            x: 12,
            borderColor: "rgba(212, 163, 89, 0.5)",
            duration: 0.35,
            ease: "power2.out",
          });
          if (title) {
            gsap.to(title, { color: "#D4A359", duration: 0.35, ease: "power2.out" });
          }
          if (indexEl) {
            gsap.to(indexEl, { scale: 1.12, duration: 0.35, ease: "power2.out" });
          }
          if (noteEl) {
            gsap.to(noteEl, { color: "#F5EFE6", duration: 0.35, ease: "power2.out" });
          }
        };

        const deactivate = () => {
          gsap.to(row, {
            x: 0,
            borderColor: "rgba(245, 239, 230, 0.12)",
            duration: 0.35,
            ease: "power2.out",
          });
          if (title) {
            gsap.to(title, { color: "#F5EFE6", duration: 0.35, ease: "power2.out" });
          }
          if (indexEl) {
            gsap.to(indexEl, { scale: 1, duration: 0.35, ease: "power2.out" });
          }
          if (noteEl) {
            gsap.to(noteEl, { color: "#8A857D", duration: 0.35, ease: "power2.out" });
          }
        };

        ScrollTrigger.create({
          trigger: row,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: activate,
          onEnterBack: activate,
          onLeave: deactivate,
          onLeaveBack: deactivate,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="spices"
      ref={sectionRef}
      className="relative border-t border-[#F5EFE6]/12 bg-[#050505] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[10px] font-medium tracking-[0.34em] text-[#D4A359] uppercase">
                THE MORNING ROAST
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.06] font-normal tracking-tight text-[#F5EFE6] sm:text-5xl lg:text-6xl">
                Eleven spices.
                <br />
                <span className="italic text-[#D4A359]">Toasted every morning.</span>
              </h2>
              <p className="mt-5 max-w-md text-xs leading-relaxed text-[#8A857D] sm:text-sm">
                Never ground ahead of service. Whole pods, barks, and stigmas are
                warmed over cast iron at 7:00 AM until their essential oils wake.
              </p>

              <div className="mt-9 overflow-hidden border border-[#F5EFE6]/12 bg-[#0D0D0D]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    ref={spiceImgRef}
                    src={FEATURE_MEDIA.spicesFlatlay}
                    alt="Eleven whole Indian spices on dark obsidian stone"
                    className="h-full w-full object-cover will-change-transform"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#F5EFE6]/12 px-4 py-3 text-[10px] tracking-[0.26em] text-[#8A857D] uppercase">
                  <span>SINGLE-ESTATE HARVESTS</span>
                  <span className="text-[#D4A359]">01 — 11</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrollable 11-Spice List */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#F5EFE6]/12">
              {SPICES.map((spice, idx) => (
                <div
                  key={spice.index}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className="grid grid-cols-12 items-baseline gap-4 border-b border-[#F5EFE6]/12 py-6 will-change-transform sm:py-8"
                >
                  <div className="col-span-2 sm:col-span-1">
                    <span className="spice-index inline-block font-serif text-xl font-light text-[#D4A359] sm:text-2xl">
                      {spice.index}
                    </span>
                  </div>

                  <div className="col-span-10 sm:col-span-4">
                    <h3 className="spice-title font-serif text-2xl font-normal text-[#F5EFE6] sm:text-3xl">
                      {spice.name}
                    </h3>
                    <span className="mt-1 block text-[9px] tracking-[0.25em] text-[#8A857D] uppercase">
                      {spice.origin}
                    </span>
                  </div>

                  <div className="col-span-10 col-start-3 sm:col-span-7 sm:col-start-auto">
                    <p className="spice-note text-xs leading-relaxed text-[#8A857D] sm:text-[13px]">
                      {spice.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
