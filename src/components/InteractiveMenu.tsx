"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  BIRYANI_VARIETIES,
  FEATURED_MENU_ITEMS,
  TABLE_ACCOMPANIMENTS,
} from "@/data/content";

export function InteractiveMenu() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);
  const rotToRef = useRef<gsap.QuickToFunc | null>(null);
  const lastXRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const el = previewRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.set(el, {
        scale: 0.6,
        opacity: 0,
        xPercent: 14,
        yPercent: -52,
      });

      xToRef.current = gsap.quickTo(el, "x", {
        duration: 0.35,
        ease: "power3.out",
      });
      yToRef.current = gsap.quickTo(el, "y", {
        duration: 0.35,
        ease: "power3.out",
      });
      rotToRef.current = gsap.quickTo(el, "rotation", {
        duration: 0.4,
        ease: "power3.out",
      });
    }, previewRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;

    if (hoveredId) {
      gsap.to(el, {
        scale: 1,
        opacity: 1,
        duration: 0.38,
        ease: "power3.out",
        overwrite: "auto",
      });
    } else {
      gsap.to(el, {
        scale: 0.6,
        opacity: 0,
        rotation: 0,
        duration: 0.3,
        ease: "power2.in",
        overwrite: "auto",
      });
    }
  }, [hoveredId]);

  useEffect(() => {
    return () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!xToRef.current || !yToRef.current || !rotToRef.current) return;

    xToRef.current(e.clientX);
    yToRef.current(e.clientY);

    const prevX = lastXRef.current ?? e.clientX;
    const vx = e.clientX - prevX;
    lastXRef.current = e.clientX;

    const clampedRot = gsap.utils.clamp(-8, 8, vx * 0.45);
    rotToRef.current(clampedRot);

    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
    }
    settleTimerRef.current = window.setTimeout(() => {
      rotToRef.current?.(0);
    }, 90);
  };

  return (
    <section
      id="menu"
      onMouseMove={handleMouseMove}
      className="relative border-t border-[#F5EFE6]/12 bg-[#0D0D0D] py-24 sm:py-36"
    >
      {/* Floating Velocity-Driven Cursor-Follow Preview Card */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden h-68 w-56 overflow-hidden border border-[#D4A359]/40 bg-[#050505] shadow-[0_28px_80px_rgba(0,0,0,0.9)] will-change-transform lg:block"
      >
        {FEATURED_MENU_ITEMS.map((item) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.name}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${
              hoveredId === item.id ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 sm:mb-20 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-medium tracking-[0.34em] text-[#D4A359] uppercase">
              EVENING TASTING &amp; À LA CARTE
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[#F5EFE6] sm:text-5xl lg:text-6xl">
              Made for the whole table.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#8A857D]">
            Hover any selection to inspect the plating. Served family-style in
            copper lagans, earthen handis, and stone platters.
          </p>
        </div>

        {/* Full-Width Horizontal Menu Rows */}
        <div
          onMouseLeave={() => {
            setHoveredId(null);
            lastXRef.current = null;
          }}
          className="border-t border-[#F5EFE6]/12"
        >
          {FEATURED_MENU_ITEMS.map((item) => {
            const isHovered = hoveredId === item.id;
            const isDimmed = hoveredId !== null && !isHovered;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                className={`relative flex flex-col justify-between gap-4 border-b border-[#F5EFE6]/12 py-7 transition-all duration-300 md:flex-row md:items-center md:py-9 ${
                  isHovered
                    ? "border-[#D4A359]/55 opacity-100"
                    : isDimmed
                      ? "opacity-40"
                      : "opacity-100"
                }`}
              >
                <div className="flex flex-col gap-2 md:max-w-2xl">
                  <span className="text-[9px] font-medium tracking-[0.3em] text-[#D4A359] uppercase">
                    {item.tag}
                  </span>
                  <h3
                    className={`font-serif text-3xl font-normal tracking-tight transition-all duration-300 sm:text-4xl lg:text-[42px] ${
                      isHovered
                        ? "translate-x-3 italic text-[#D4A359]"
                        : "translate-x-0 text-[#F5EFE6]"
                    }`}
                  >
                    {item.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#8A857D] sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-6 md:justify-end">
                  <div className="h-14 w-14 overflow-hidden border border-[#F5EFE6]/12 bg-[#050505] lg:hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-sans text-lg font-medium tracking-wide text-[#D4A359] sm:text-xl">
                    {item.price}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2-Column Compact Menu Grid for Biryani Varieties & Sides */}
        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-6 flex items-baseline justify-between border-b border-[#F5EFE6]/12 pb-3">
              <h4 className="font-serif text-2xl font-normal text-[#F5EFE6] sm:text-3xl">
                Handi Dum Varieties
              </h4>
              <span className="text-[10px] tracking-[0.26em] text-[#8A857D] uppercase">
                SEALED TO ORDER
              </span>
            </div>

            <div className="divide-y divide-[#F5EFE6]/10">
              {BIRYANI_VARIETIES.map((item) => (
                <div
                  key={item.name}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <div>
                    <p className="font-serif text-xl text-[#F5EFE6]">{item.name}</p>
                    <p className="mt-1 text-xs text-[#8A857D]">{item.detail}</p>
                  </div>
                  <span className="shrink-0 font-sans text-sm font-medium text-[#D4A359]">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-baseline justify-between border-b border-[#F5EFE6]/12 pb-3">
              <h4 className="font-serif text-2xl font-normal text-[#F5EFE6] sm:text-3xl">
                Accompaniments &amp; Elixirs
              </h4>
              <span className="text-[10px] tracking-[0.26em] text-[#8A857D] uppercase">
                FOR THE CENTER
              </span>
            </div>

            <div className="divide-y divide-[#F5EFE6]/10">
              {TABLE_ACCOMPANIMENTS.map((item) => (
                <div
                  key={item.name}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <div>
                    <p className="font-serif text-xl text-[#F5EFE6]">{item.name}</p>
                    <p className="mt-1 text-xs text-[#8A857D]">{item.detail}</p>
                  </div>
                  <span className="shrink-0 font-sans text-sm font-medium text-[#D4A359]">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
