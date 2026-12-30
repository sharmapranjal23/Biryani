"use client";

import React, { useEffect, useState } from "react";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

interface NavbarProps {
  onOpenReserve: () => void;
}

const NAV_LINKS = [
  { label: "MENU", href: "#menu" },
  { label: "CRAFT", href: "#craft" },
  { label: "SPICES", href: "#spices" },
  { label: "RESERVE", href: "#reserve" },
];

export function Navbar({ onOpenReserve }: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-[#F5EFE6]/12 bg-[#050505]/80 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#050505]/90 via-[#050505]/40 to-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-10 sm:py-5">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
          className="group flex items-baseline gap-2.5"
        >
          <span className="font-serif text-lg font-medium tracking-[0.22em] text-[#F5EFE6] uppercase transition-colors group-hover:text-[#D4A359] sm:text-xl">
            DUM &amp; SAFFRON
          </span>
          <span className="hidden text-[9px] tracking-[0.3em] text-[#8A857D] uppercase lg:inline">
            HYDERABAD · EST. 1928
          </span>
        </a>

        <div className="flex items-center gap-5 sm:gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href, -40);
                  }}
                  className="text-[11px] font-medium tracking-[0.25em] text-[#8A857D] uppercase transition-colors duration-300 hover:text-[#F5EFE6]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <MagneticButton
            type="button"
            onClick={onOpenReserve}
            strength={0.25}
            className="cursor-pointer border border-[#F5EFE6]/25 bg-[#0D0D0D]/60 px-4 py-2 text-[10px] font-medium tracking-[0.24em] text-[#F5EFE6] uppercase transition-colors duration-300 hover:border-[#D4A359] hover:bg-[#D4A359]/10 hover:text-[#D4A359] sm:px-5 sm:py-2.5 sm:text-[11px]"
          >
            BOOK A TABLE
          </MagneticButton>
        </div>
      </nav>
    </header>
  );
}
