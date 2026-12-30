"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface ClosingFooterProps {
  onOpenReserve: () => void;
}

const HEADLINE_LINES = ["Come lift", "the lid."];

export function ClosingFooter({ onOpenReserve }: ClosingFooterProps) {
  const { scrollTo } = useSmoothScroll();
  const footerRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const subRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const lines = lineRefs.current.filter(Boolean);
      if (lines.length > 0) {
        gsap.fromTo(
          lines,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 1.0,
            ease: "power4.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      if (subRef.current) {
        gsap.fromTo(
          subRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            delay: 0.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="reserve"
      ref={footerRef}
      className="relative border-t border-[#F5EFE6]/12 bg-[#050505] pt-28 pb-12 sm:pt-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Closing Hero CTA with Masked Line-by-Line Reveal */}
        <div className="flex flex-col items-center border-b border-[#F5EFE6]/12 pb-24 text-center sm:pb-32">
          <span className="text-[10px] font-medium tracking-[0.36em] text-[#D4A359] uppercase">
            TABLESIDE DUM SERVICE
          </span>

          <h2 className="mt-5 font-serif text-5xl leading-[1.02] font-normal tracking-tight text-[#F5EFE6] sm:text-7xl lg:text-8xl">
            {HEADLINE_LINES.map((line, idx) => (
              <span key={line} className="block overflow-hidden py-1">
                <span
                  ref={(el) => {
                    lineRefs.current[idx] = el;
                  }}
                  className={`inline-block ${idx === 1 ? "italic text-[#D4A359]" : ""}`}
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>

          <p
            ref={subRef}
            className="mt-5 max-w-md text-xs leading-relaxed text-[#8A857D] sm:text-sm"
          >
            Intimate nightly seatings with live clay-hearth service. Reserve your
            handi in advance.
          </p>

          <MagneticButton
            type="button"
            onClick={onOpenReserve}
            strength={0.32}
            className="group mt-10 inline-flex cursor-pointer items-center gap-3 border border-[#D4A359] bg-transparent px-8 py-4 text-[11px] font-medium tracking-[0.28em] text-[#D4A359] uppercase transition-colors duration-300 hover:bg-[#D4A359] hover:text-[#050505]"
          >
            <span>BOOK A TABLE</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </div>

        {/* Hours, Address & Navigation Metadata */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-2xl tracking-[0.18em] text-[#F5EFE6] uppercase">
              DUM &amp; SAFFRON
            </p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#8A857D]">
              Hyderabadi royal kitchen and open-hearth dining room dedicated to
              slow-sealed copper dum cooking.
            </p>
          </div>

          <div>
            <p className="text-[10px] font-medium tracking-[0.28em] text-[#D4A359] uppercase">
              DINING HOURS
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#8A857D]">
              <li>Tue – Thu: 5:30 PM – 10:30 PM</li>
              <li>Fri – Sun: 5:00 PM – 11:30 PM</li>
              <li>Monday: Spice Roasting &amp; Closed</li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-medium tracking-[0.28em] text-[#D4A359] uppercase">
              ADDRESS
            </p>
            <address className="mt-3 space-y-1.5 text-xs not-italic text-[#8A857D]">
              <p>418 Mercer Courtyard, SoHo</p>
              <p>New York, NY 10013</p>
              <p className="pt-1 text-[#F5EFE6]/80">concierge@dumandsaffron.com</p>
            </address>
          </div>

          <div>
            <p className="text-[10px] font-medium tracking-[0.28em] text-[#D4A359] uppercase">
              EXPLORE
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#8A857D]">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(0);
                  }}
                  className="transition-colors hover:text-[#F5EFE6]"
                >
                  Signature 01–08
                </a>
              </li>
              <li>
                <a
                  href="#craft"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#craft", -40);
                  }}
                  className="transition-colors hover:text-[#F5EFE6]"
                >
                  The Four-Step Craft
                </a>
              </li>
              <li>
                <a
                  href="#spices"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#spices", -40);
                  }}
                  className="transition-colors hover:text-[#F5EFE6]"
                >
                  Eleven Spices
                </a>
              </li>
              <li>
                <a
                  href="#menu"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#menu", -40);
                  }}
                  className="transition-colors hover:text-[#F5EFE6]"
                >
                  Evening Menu
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#F5EFE6]/12 pt-8 text-[10px] tracking-[0.24em] text-[#8A857D] uppercase sm:flex-row">
          <p>© {new Date().getFullYear()} DUM &amp; SAFFRON. ALL RIGHTS RESERVED.</p>
          <p>HYDERABAD · NEW YORK</p>
        </div>
      </div>
    </footer>
  );
}
