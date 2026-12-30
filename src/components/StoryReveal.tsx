"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STORY_INLINE_IMAGES } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

interface StorySegment {
  type: "text" | "pill";
  content: string;
  image?: string;
  alt?: string;
}

const STORY_SEGMENTS: StorySegment[] = [
  {
    type: "text",
    content: "Every handi starts the night before. Meat rests in yoghurt and red chilli,",
  },
  {
    type: "pill",
    content: "marinate",
    image: STORY_INLINE_IMAGES.spices,
    alt: "Toasted whole Indian spices",
  },
  {
    type: "text",
    content: "basmati is washed until the water runs clear,",
  },
  {
    type: "pill",
    content: "basmati",
    image: STORY_INLINE_IMAGES.basmati,
    alt: "Aged saffron basmati rice",
  },
  {
    type: "text",
    content:
      "and eleven whole spices are toasted until the kitchen smells like a wedding. Then we layer it, seal the lid with dough,",
  },
  {
    type: "pill",
    content: "handi",
    image: STORY_INLINE_IMAGES.handi,
    alt: "Clay handi sealed with dough",
  },
  {
    type: "text",
    content:
      "and leave it on low fire. That is dum — the oldest trick in Hyderabad, and the only one we use.",
  },
];

export function StoryReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordContainerRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const container = wordContainerRef.current;
      if (!container) return;

      const items = container.querySelectorAll<HTMLElement>(".story-seq-item");
      if (items.length === 0) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 45%",
          scrub: 0.6,
        },
      });

      items.forEach((item, idx) => {
        const isPill = item.dataset.kind === "pill";
        const at = idx * 0.05;

        if (isPill) {
          gsap.set(item, { scale: 0.6, opacity: 0 });
          tl.to(
            item,
            {
              scale: 1,
              opacity: 1,
              duration: 0.28,
              ease: "back.out(1.6)",
            },
            at
          );
        } else {
          gsap.set(item, { color: "#2E2C29", opacity: 0.25 });
          tl.to(
            item,
            {
              color: "#F5EFE6",
              opacity: 1,
              duration: 0.22,
              ease: "none",
            },
            at
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-[#F5EFE6]/12 bg-[#050505] py-28 sm:py-40 lg:py-48"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        <div className="mb-10 flex items-center gap-4">
          <span className="h-[1px] w-10 bg-[#D4A359]" />
          <span className="text-[10px] font-medium tracking-[0.34em] text-[#D4A359] uppercase">
            THE PHILOSOPHY OF DUM
          </span>
        </div>

        <p
          ref={wordContainerRef}
          className="font-serif text-3xl leading-[1.35] font-normal tracking-[-0.01em] sm:text-5xl sm:leading-[1.28] lg:text-[58px] lg:leading-[1.22]"
        >
          {STORY_SEGMENTS.map((segment, segIdx) => {
            if (segment.type === "pill" && segment.image) {
              return (
                <span
                  key={`pill-${segIdx}`}
                  data-kind="pill"
                  className="story-seq-item mx-2 inline-flex h-[0.78em] w-[1.65em] translate-y-[0.12em] items-center justify-center overflow-hidden rounded-full border border-[#D4A359]/45 bg-[#0D0D0D] align-baseline opacity-0 shadow-[0_0_24px_rgba(212,163,89,0.16)] sm:mx-3"
                >
                  <img
                    src={segment.image}
                    alt={segment.alt ?? segment.content}
                    className="h-full w-full object-cover"
                  />
                </span>
              );
            }

            const words = segment.content.split(" ");
            return words.map((word, wIdx) => (
              <React.Fragment key={`w-${segIdx}-${wIdx}`}>
                <span
                  data-kind="word"
                  className="story-seq-item inline-block text-[#2E2C29] opacity-25"
                >
                  {word}
                </span>{" "}
              </React.Fragment>
            ));
          })}
        </p>
      </div>
    </section>
  );
}
