"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_DISHES } from "@/data/content";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface HeroShowcaseProps {
  revealStarted?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  kind: "ember" | "spice" | "steam";
}

export function HeroShowcase({ revealStarted = false }: HeroShowcaseProps) {
  const containerRef = useRef<HTMLElement>(null);
  const introScaleRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const railFillRef = useRef<HTMLSpanElement>(null);
  const railKnobRef = useRef<HTMLSpanElement>(null);

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dishRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const infoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const scrollBoostRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const { scrollTo } = useSmoothScroll();

  // Simultaneous preloader curtain scale-down reveal (1.12 -> 1) on slide 0
  useLayoutEffect(() => {
    const el = introScaleRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (!revealStarted) {
        gsap.set(el, { scale: 1.12 });
      } else {
        gsap.fromTo(
          el,
          { scale: 1.12 },
          { scale: 1, duration: 1.1, ease: "power4.inOut" }
        );
      }
    }, introScaleRef);

    return () => ctx.revert();
  }, [revealStarted]);

  // Continuous pulsing radial glow + mouse-move 3D tilt
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          scale: 1.1,
          opacity: 1,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Lightweight HTML5 Canvas particle / spice burst layer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const colors = [
      "rgba(212, 163, 89, ",
      "rgba(235, 184, 108, ",
      "rgba(196, 86, 40, ",
      "rgba(245, 239, 230, ",
    ];

    const createParticle = (burst = false): Particle => {
      const cx = width * 0.5;
      const cy = height * 0.48;
      const angle = Math.random() * Math.PI * 2;
      const dist = burst ? 40 + Math.random() * 140 : 60 + Math.random() * 260;
      const speed = burst ? 1.5 + Math.random() * 3.8 : 0.18 + Math.random() * 0.45;
      const kindRoll = Math.random();
      const kind: Particle["kind"] =
        kindRoll < 0.5 ? "ember" : kindRoll < 0.8 ? "spice" : "steam";

      return {
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
        vx: Math.cos(angle) * speed,
        vy:
          kind === "steam"
            ? -(0.35 + Math.random() * 0.75)
            : Math.sin(angle) * speed - 0.2,
        size:
          kind === "steam"
            ? 12 + Math.random() * 22
            : kind === "ember"
              ? 1.5 + Math.random() * 2.5
              : 1 + Math.random() * 1.8,
        alpha: kind === "steam" ? 0.045 : 0.3 + Math.random() * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        kind,
      };
    };

    const particles: Particle[] = Array.from({ length: 46 }, () =>
      createParticle(false)
    );

    const tick = () => {
      ctx2d.clearRect(0, 0, width, height);

      // Decay scroll burst energy smoothly
      const boost = scrollBoostRef.current;
      scrollBoostRef.current *= 0.91;

      const cx = width * 0.5;
      const cy = height * 0.48;

      if (boost > 0.35 && particles.length < 85) {
        particles.push(createParticle(true));
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const dx = p.x - cx;
        const dy = p.y - cy;
        const len = Math.hypot(dx, dy) || 1;

        // Accelerate particles outward during dish scroll transitions
        if (boost > 0.05 && p.kind !== "steam") {
          p.vx += (dx / len) * boost * 0.24;
          p.vy += (dy / len) * boost * 0.24;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.982;
        p.vy *= 0.982;

        if (p.kind === "steam") {
          p.vy -= 0.008;
        } else {
          p.vy -= 0.003;
        }

        // Recycle particles outside viewport
        if (
          p.x < -60 ||
          p.x > width + 60 ||
          p.y < -60 ||
          p.y > height + 60
        ) {
          if (particles.length > 46) {
            particles.splice(i, 1);
            continue;
          }
          particles[i] = createParticle(false);
        }

        ctx2d.beginPath();
        if (p.kind === "steam") {
          const grad = ctx2d.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, `rgba(245, 239, 230, ${p.alpha})`);
          grad.addColorStop(1, "rgba(245, 239, 230, 0)");
          ctx2d.fillStyle = grad;
          ctx2d.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx2d.fill();
        } else {
          ctx2d.fillStyle = `${p.color}${Math.min(0.85, p.alpha + boost * 0.15)})`;
          ctx2d.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Mouse-move 3D tilt on centerpiece dishes + glow using quickTo
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const tiltTargets = gsap.utils.toArray<HTMLElement>(".hero-tilt-layer");
    if (tiltTargets.length === 0) return;

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(tiltTargets, {
        rotationY: nx * 16,
        rotationX: -ny * 14,
        duration: 0.55,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const handleLeave = () => {
      gsap.to(tiltTargets, {
        rotationY: 0,
        rotationX: 0,
        duration: 0.7,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", handleLeave);

    return () => {
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  // Master ScrollTrigger pinned 8-dish choreography
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const totalSlides = HERO_DISHES.length;
      const transitions = totalSlides - 1;

      slideRefs.current.forEach((slide, idx) => {
        if (!slide) return;
        gsap.set(slide, { autoAlpha: idx === 0 ? 1 : 0 });
      });

      dishRefs.current.forEach((dish, idx) => {
        if (!dish) return;
        if (idx === 0) {
          gsap.set(dish, {
            scale: 1.04,
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
          });
        } else {
          gsap.set(dish, {
            scale: 0.78,
            y: 60,
            opacity: 0,
            filter: "blur(8px)",
          });
        }
      });

      wordRefs.current.forEach((word, idx) => {
        if (!word) return;
        gsap.set(word, {
          clipPath: idx === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
          xPercent: idx === 0 ? 0 : -8,
          opacity: idx === 0 ? 1 : 0,
        });
      });

      infoRefs.current.forEach((info, idx) => {
        if (!info) return;
        const items = info.querySelectorAll(".hero-info-line");
        gsap.set(items, {
          yPercent: idx === 0 ? 0 : 105,
          opacity: idx === 0 ? 1 : 0,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=900%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            // Feed scroll velocity into the particle burst canvas
            const vel = Math.abs(self.getVelocity());
            if (vel > 45) {
              scrollBoostRef.current = Math.min(3.5, vel / 650);
            }

            // Smooth vertical progress rail
            if (railFillRef.current) {
              gsap.set(railFillRef.current, { scaleY: self.progress });
            }
            if (railKnobRef.current) {
              gsap.set(railKnobRef.current, {
                top: `${self.progress * 100}%`,
              });
            }

            // Optional frame-by-frame video scrubbing when dish.videoUrl is present
            const exactSlide = self.progress * transitions;
            const currentIdx = Math.min(
              totalSlides - 1,
              Math.max(0, Math.round(exactSlide))
            );

            HERO_DISHES.forEach((d, idx) => {
              const video = videoRefs.current[idx];
              if (
                d.videoUrl &&
                video &&
                video.readyState >= 2 &&
                Number.isFinite(video.duration)
              ) {
                const localProgress = gsap.utils.clamp(
                  0,
                  1,
                  exactSlide - (idx - 0.5)
                );
                video.currentTime = video.duration * localProgress;
              }
            });

            if (currentIdx !== activeIndexRef.current) {
              activeIndexRef.current = currentIdx;
              setActiveIndex(currentIdx);
            }
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      for (let i = 0; i < transitions; i++) {
        const segmentStart = i;
        const outSlide = slideRefs.current[i];
        const inSlide = slideRefs.current[i + 1];
        const outDish = dishRefs.current[i];
        const inDish = dishRefs.current[i + 1];
        const outWord = wordRefs.current[i];
        const inWord = wordRefs.current[i + 1];
        const outInfoItems =
          infoRefs.current[i]?.querySelectorAll(".hero-info-line") ?? [];
        const inInfoItems =
          infoRefs.current[i + 1]?.querySelectorAll(".hero-info-line") ?? [];

        // Subtle continuous horizontal drift on outgoing word before exit
        tl.to(
          outWord,
          {
            xPercent: 8,
            clipPath: "inset(0% 0% 100% 0%)",
            opacity: 0,
            duration: 0.48,
            ease: "power2.in",
          },
          segmentStart
        )
          .to(
            outInfoItems,
            {
              yPercent: -105,
              opacity: 0,
              stagger: 0.03,
              duration: 0.36,
              ease: "power2.in",
            },
            segmentStart
          )
          .to(
            outDish,
            {
              scale: 1.25,
              y: -60,
              opacity: 0,
              filter: "blur(6px)",
              duration: 0.5,
              ease: "power2.in",
            },
            segmentStart
          )
          .set(outSlide, { autoAlpha: 0 }, segmentStart + 0.52)
          // Incoming dish dramatic depth choreography: 0.78 + blur(8px) -> 1.08 crisp
          .set(inSlide, { autoAlpha: 1 }, segmentStart + 0.34)
          .fromTo(
            inWord,
            {
              clipPath: "inset(100% 0% 0% 0%)",
              xPercent: -8,
              opacity: 0,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              xPercent: 0,
              opacity: 1,
              duration: 0.56,
              ease: "power3.out",
            },
            segmentStart + 0.36
          )
          .fromTo(
            inDish,
            {
              scale: 0.78,
              y: 60,
              opacity: 0,
              filter: "blur(8px)",
            },
            {
              scale: 1.08,
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.58,
              ease: "power3.out",
            },
            segmentStart + 0.36
          )
          .fromTo(
            inInfoItems,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.05,
              duration: 0.45,
              ease: "power3.out",
            },
            segmentStart + 0.44
          );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleJumpToDish = (index: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const progress = index / (HERO_DISHES.length - 1);
    const targetY = st.start + (st.end - st.start) * progress;
    scrollTo(targetY);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#050505] select-none"
    >
      {/* Ambient pitch-black hearth vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,163,89,0.08)_0%,rgba(5,5,5,0.68)_52%,#050505_88%)]" />

      {/* Dynamic HTML5 Canvas Spice & Ember Burst Layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-15 h-full w-full"
      />

      {/* Shared Pulsing Warm Radial Glow */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div
          ref={glowRef}
          className="absolute top-[35%] left-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,163,89,0.26)_0%,rgba(176,68,20,0.09)_46%,transparent_72%)] opacity-75 blur-2xl sm:h-[400px] sm:w-[400px] md:top-1/2 lg:h-[500px] lg:w-[500px]"
        />
      </div>

      {/* 8 Stacked Dish Slides */}
      {HERO_DISHES.map((dish, idx) => (
        <div
          key={dish.id}
          ref={(el) => {
            slideRefs.current[idx] = el;
          }}
          className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col justify-end px-5 pt-20 pb-14 sm:px-10 md:justify-center md:pt-16 md:pb-10"
        >
          {/* Massive Full-Width Background/Overlap Display Word */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[44%] z-10 flex -translate-y-1/2 justify-center overflow-hidden md:top-[58%]"
          >
            <span
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              className="inline-block font-serif text-[23vw] leading-[0.84] font-bold tracking-[-0.03em] whitespace-nowrap text-[#F5EFE6]/[0.08] sm:text-[19vw] lg:text-[15.5vw]"
            >
              {dish.displayWord}
            </span>
          </div>

          {/* Centerpiece Dish Visual (supports optional scrubbed videoUrl) */}
          <div
            ref={(el) => {
              dishRefs.current[idx] = el;
            }}
            style={{ perspective: "1200px" }}
            className="pointer-events-none absolute top-[35%] left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center md:top-1/2"
          >
            <div
              style={{ transformStyle: "preserve-3d" }}
              className="hero-tilt-layer relative h-[240px] w-[240px] sm:h-[330px] sm:w-[330px] md:h-[390px] md:w-[390px] lg:h-[460px] lg:w-[460px]"
            >
              <div
                ref={idx === 0 ? introScaleRef : undefined}
                className="h-full w-full will-change-transform"
              >
                {dish.videoUrl ? (
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={dish.videoUrl}
                    muted
                    playsInline
                    preload="auto"
                    className="studio-vignette h-full w-full object-contain drop-shadow-[0_28px_60px_rgba(0,0,0,0.95)]"
                  />
                ) : (
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="studio-vignette h-full w-full object-contain drop-shadow-[0_28px_60px_rgba(0,0,0,0.95)]"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Left Column Editorial Metadata with Masked Slide-Up Lines */}
          <div
            ref={(el) => {
              infoRefs.current[idx] = el;
            }}
            className="relative z-30 max-w-sm md:max-w-[365px]"
          >
            <div className="overflow-hidden">
              <div className="hero-info-line flex items-baseline gap-4">
                <span className="font-serif text-5xl leading-none font-light text-[#D4A359] sm:text-6xl">
                  {dish.index}
                </span>
                <span className="text-[10px] font-medium tracking-[0.28em] text-[#8A857D] uppercase">
                  {dish.category}
                </span>
              </div>
            </div>

            <div className="mt-3 overflow-hidden">
              <h1 className="hero-info-line font-serif text-3xl leading-[1.06] font-normal tracking-tight text-[#F5EFE6] sm:text-4xl lg:text-[44px]">
                {dish.name}
              </h1>
            </div>

            <div className="mt-3 overflow-hidden">
              <p className="hero-info-line line-clamp-2 text-xs leading-relaxed text-[#8A857D] sm:text-[13px]">
                {dish.description}
              </p>
            </div>

            <div className="mt-4 overflow-hidden border-t border-[#F5EFE6]/12 pt-4">
              <div className="hero-info-line flex items-center gap-5">
                <span className="font-sans text-base font-medium tracking-wide text-[#D4A359]">
                  {dish.price}
                </span>
                <span className="text-[10px] tracking-[0.24em] text-[#8A857D] uppercase">
                  {dish.accentNote}
                </span>
              </div>
            </div>

            <div className="mt-5 overflow-hidden">
              <a
                href="#menu"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#menu", -40);
                }}
                className="hero-info-line group inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.28em] text-[#F5EFE6] uppercase transition-colors hover:text-[#D4A359]"
              >
                <span>TO THE MENU</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Right Edge Vertical Progress Indicator (01 to 08) with Continuous Gold Rail */}
      <div
        aria-label="Signature dishes navigation"
        className="absolute top-1/2 right-4 z-30 flex -translate-y-1/2 items-center gap-3.5 sm:right-8"
      >
        <div className="flex flex-col items-end gap-2.5">
          {HERO_DISHES.map((dish, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={dish.id}
                type="button"
                onClick={() => handleJumpToDish(idx)}
                aria-label={`Jump to ${dish.name}`}
                className="group flex cursor-pointer items-center gap-2.5 py-0.5"
              >
                <span
                  className={`text-[10px] tracking-[0.2em] transition-all duration-300 ${
                    isActive
                      ? "font-semibold text-[#D4A359] opacity-100"
                      : "text-[#8A857D] opacity-50 group-hover:text-[#F5EFE6] group-hover:opacity-100"
                  }`}
                >
                  {dish.index}
                </span>
                <span
                  className={`block h-[1px] transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-[#D4A359]"
                      : "w-2.5 bg-[#F5EFE6]/25 group-hover:w-4 group-hover:bg-[#F5EFE6]/60"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Continuous scrubbed vertical gold rail */}
        <div className="relative hidden h-44 w-[2px] bg-[#F5EFE6]/12 sm:block">
          <span
            ref={railFillRef}
            style={{ transform: "scaleY(0)", transformOrigin: "top center" }}
            className="absolute inset-0 block bg-[#D4A359]"
          />
          <span
            ref={railKnobRef}
            style={{ top: "0%" }}
            className="absolute left-1/2 block h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4A359] bg-[#050505] shadow-[0_0_10px_rgba(212,163,89,0.65)]"
          />
        </div>
      </div>

      {/* Bottom Left Scroll Cue */}
      <div className="pointer-events-none absolute bottom-5 left-5 z-30 flex items-center gap-3 sm:bottom-8 sm:left-10">
        <span className="block h-5 w-[1px] bg-gradient-to-b from-[#D4A359] to-transparent" />
        <span className="text-[9px] font-medium tracking-[0.3em] text-[#8A857D] uppercase sm:text-[10px]">
          SCROLL TO TRACE THE NEXT DISH
        </span>
      </div>
    </section>
  );
}
