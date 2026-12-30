"use client";

import React, { useCallback, useState } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { HeroShowcase } from "@/components/HeroShowcase";
import { StoryReveal } from "@/components/StoryReveal";
import { CraftStrip } from "@/components/CraftStrip";
import { MaskedBiryaniReveal } from "@/components/MaskedBiryaniReveal";
import { SpicesSplit } from "@/components/SpicesSplit";
import { InteractiveMenu } from "@/components/InteractiveMenu";
import { TandoorGallery } from "@/components/TandoorGallery";
import { GheeStatement } from "@/components/GheeStatement";
import { ClosingFooter } from "@/components/ClosingFooter";
import { ReservationModal } from "@/components/ReservationModal";

export default function HomePage() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [revealStarted, setRevealStarted] = useState(false);

  const handleCurtainStart = useCallback(() => {
    setRevealStarted(true);
  }, []);

  return (
    <SmoothScrollProvider>
      <Preloader onCurtainStart={handleCurtainStart} />
      <Navbar onOpenReserve={() => setReserveOpen(true)} />

      <main className="relative bg-[#050505] text-[#F5EFE6]">
        {/* Section 1: Pinned 8-Dish Scroll-Driven Showcase */}
        <HeroShowcase revealStarted={revealStarted} />

        {/* Section 2: Word-by-Word Scroll Reveal Story */}
        <StoryReveal />

        {/* Section 3: Pinned 4-Step Craft Horizontal Strip */}
        <CraftStrip />

        {/* Section 4: Giant "BIRIYANI" SVG Mask Zoom-Through Portal */}
        <MaskedBiryaniReveal />

        {/* Section 5: Eleven Spices Sticky Split */}
        <SpicesSplit />

        {/* Section 6: Interactive Menu with Velocity Cursor-Follow Preview */}
        <InteractiveMenu />

        {/* Section 7: 3-Column Tandoor Gallery */}
        <TandoorGallery />

        {/* Section 8: Butter. Ghee. Patience. Statement Section */}
        <GheeStatement />

        {/* Section 9: Closing CTA & Footer */}
        <ClosingFooter onOpenReserve={() => setReserveOpen(true)} />
      </main>

      <ReservationModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
      />
    </SmoothScrollProvider>
  );
}
