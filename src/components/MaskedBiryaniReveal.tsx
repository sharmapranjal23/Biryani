"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FEATURE_MEDIA } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export function MaskedBiryaniReveal() {
  const triggerRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Zoom camera straight through the SVG-masked BIRIYANI letters into the overhead dish
      tl.fromTo(
        portalRef.current,
        { scale: 1, opacity: 1 },
        {
          scale: 28,
          duration: 1.1,
          ease: "power2.in",
          transformOrigin: "46% 50%",
        },
        0
      )
        .to(
          portalRef.current,
          {
            opacity: 0,
            duration: 0.3,
            ease: "power1.out",
          },
          0.75
        )
        .fromTo(
          bannerRef.current,
          { scale: 1.16 },
          { scale: 1, duration: 1.2, ease: "power2.out" },
          0
        )
        .fromTo(
          captionRef.current,
          { y: 48, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
          0.82
        );
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={triggerRef}
      className="relative h-screen w-full overflow-hidden border-t border-[#F5EFE6]/12 bg-[#050505]"
    >
      {/* Full-bleed overhead dish banner visible through the SVG mask & revealed after zoom */}
      <div ref={bannerRef} className="absolute inset-0 z-10 will-change-transform">
        <img
          src={FEATURE_MEDIA.biryaniOverhead}
          alt="Royal Hyderabadi Dum Biryani overhead"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-[#050505]/55" />
      </div>

      {/* SVG Mask Portal Layer (#050505 shroud with transparent BIRIYANI cutout) */}
      <div
        ref={portalRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center will-change-transform"
      >
        <svg
          viewBox="0 0 1440 810"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <defs>
            <mask id="biriyani-portal-mask">
              <rect width="1440" height="810" fill="white" />
              <text
                x="720"
                y="415"
                textAnchor="middle"
                dominantBaseline="central"
                fill="black"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontWeight: 700,
                  fontSize: "248px",
                  letterSpacing: "-0.03em",
                }}
              >
                BIRIYANI
              </text>
            </mask>
          </defs>
          <rect
            width="1440"
            height="810"
            fill="#050505"
            mask="url(#biriyani-portal-mask)"
          />
        </svg>
      </div>

      {/* Editorial Quote Fade-Up */}
      <div
        ref={captionRef}
        className="relative z-30 flex h-full flex-col items-center justify-end px-6 pb-20 text-center opacity-0 sm:pb-24"
      >
        <span className="mb-3 text-[10px] tracking-[0.34em] text-[#D4A359] uppercase">
          UNTIL THE LAST EMBER FADES
        </span>
        <p className="font-serif text-3xl italic tracking-tight text-[#F5EFE6] sm:text-5xl lg:text-6xl">
          &ldquo;Open until the table runs quiet.&rdquo;
        </p>
      </div>
    </section>
  );
}
