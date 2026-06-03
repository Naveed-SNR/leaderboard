"use client";

import { cn } from "@/lib/utils";
import { useRef, useEffect, useState, createContext, useContext } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Tilt from 'react-parallax-tilt';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

import Image from "next/image";

type GlowContextType = {
  globalX: number;
  globalY: number;
  active: boolean;
};

const GlowContext = createContext<GlowContextType>({
  globalX: 0,
  globalY: 0,
  active: false,
});

function Avatar({ name }: { name: string }) {
  const initials = name.substring(0, 2).toUpperCase();
  return (
    <div className="w-full h-full flex items-center justify-center font-bold text-muted-foreground text-2xl tracking-widest">
      {initials}
    </div>
  );
}

function TrophyIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7c0 3.31 2.69 6 6 6s6-2.69 6-6V2Z" />
    </svg>
  );
}

function MedalIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
      <path d="M11 12 5.12 2.2" />
      <path d="m13 12 5.88-9.8" />
      <path d="M8 7h8" />
      <circle cx="12" cy="17" r="5" />
      <path d="M12 18v-2h-.5" />
    </svg>
  );
}

function PlayerCard({
  rank,
  name,
  opened,
  prize,
  isFirst,
}: {
  rank: string;
  name: string;
  opened: string;
  prize: string;
  isFirst: boolean;
}) {
  const { globalX, globalY, active: globalActive } = useContext(GlowContext);
  const cardRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const innerGlowRef = useRef<HTMLDivElement>(null);
  const quickToRef = useRef<{
    x: (value: number) => void;
    y: (value: number) => void;
  } | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!cardRef.current) return;
    quickToRef.current = {
      x: gsap.quickTo(cardRef.current, "rotateX", { duration: 0.15, ease: "power2.out" }),
      y: gsap.quickTo(cardRef.current, "rotateY", { duration: 0.15, ease: "power2.out" }),
    };
    return () => {
      quickToRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!frontRef.current) return;
    if (globalActive) {
      const rect = frontRef.current.getBoundingClientRect();
      const x = ((globalX - rect.left) / rect.width) * 100;
      const y = ((globalY - rect.top) / rect.height) * 100;
      frontRef.current.style.setProperty("--outer-x", `${x}%`);
      frontRef.current.style.setProperty("--outer-y", `${y}%`);
    } else {
      frontRef.current.style.removeProperty("--outer-x");
      frontRef.current.style.removeProperty("--outer-y");
    }
  }, [globalX, globalY, globalActive]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !quickToRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -((y - centerY) / centerY) * 25;
    const rotateY = ((x - centerX) / centerX) * 25;
    quickToRef.current.x(rotateX);
    quickToRef.current.y(rotateY);

    if (innerGlowRef.current) {
      innerGlowRef.current.style.setProperty("--glow-x", `${(x / rect.width) * 100}%`);
      innerGlowRef.current.style.setProperty("--glow-y", `${(y / rect.height) * 100}%`);
    }
  };

  const handleMouseLeave = () => {
    if (!quickToRef.current) return;
    quickToRef.current.x(0);
    quickToRef.current.y(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      className="relative w-full h-full transform-3d"
      style={{ perspective: "800px" }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        className="relative w-full h-full transform-3d"
      >
        {/* Back Face */}
        <div
          className="absolute inset-0 w-full h-full rounded-xl overflow-hidden shadow-2xl bg-zinc-950/80 backdrop-blur-md border border-white/10"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg) translateZ(1px)",
          }}
        >
          <Image src="/back.png" alt="Card back" fill className="object-cover opacity-90 pointer-events-none" />
        </div>

        {/* Front Face */}
        <div
          ref={frontRef}
          className="w-full h-full flex flex-col items-center p-5 sm:p-6 rounded-xl bg-card/70 text-card-foreground backdrop-blur-md shadow-2xl border-primary/80 border-4 md:border-[6px] relative"
          style={globalActive
            ? { backgroundImage: "radial-gradient(circle 400px at var(--outer-x, 50%) var(--outer-y, 50%), rgba(251, 191, 36, 0.15), transparent 65%)" }
            : undefined
          }
        >
            <div
              ref={innerGlowRef}
              className="absolute inset-0 rounded-xl pointer-events-none -z-10 transition-opacity duration-300"
              style={{
                opacity: isHovered ? 1 : 0,
                backgroundImage:
                  "radial-gradient(circle 120px at var(--glow-x, 50%) var(--glow-y, 50%), rgba(251, 191, 36, 0.06), transparent 60%)",
              }}
            />
            <div className="flex items-center space-x-2 mb-4">
              {isFirst ? (
                <TrophyIcon className="w-5 h-5 text-primary" />
              ) : (
                <MedalIcon className="w-5 h-5 text-muted-foreground" />
              )}
              <span
                className={cn(
                  "font-bold uppercase tracking-widest text-sm",
                  isFirst ? "text-primary" : "text-muted-foreground"
                )}
              >
                {rank} Place
              </span>
            </div>
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-muted flex items-center justify-center mt-2 mb-4 overflow-hidden border-4 border-background shadow-sm relative z-10">
              <Avatar name={name} />
            </div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-4 text-center">{name}</h3>
            <p className="text-muted-foreground font-medium mb-6 tracking-wide text-xs sm:text-sm text-center">
              OPENED {opened}
            </p>
            <div
              className={cn(
                "w-full py-4 px-4 sm:px-6 text-center rounded-lg border transition-colors mt-auto",
                isFirst
                  ? "bg-primary/10 border-primary/20 text-primary hover:bg-primary/20"
                  : "bg-secondary/30 border-border text-secondary-foreground hover:bg-secondary/50"
              )}
            >
              <p className="text-[10px] sm:text-xs uppercase font-bold opacity-80 mb-1 tracking-widest">
                Grand Prize
              </p>
              <p className="text-2xl sm:text-3xl font-black">{prize}</p>
            </div>
        </div>
      </div>
    </div>
  );
}

const defaultOptions = {
  reverse: false,  // reverse the tilt direction
  max: 3,     // max tilt rotation (degrees)
  perspective: 1000,   // Transform perspective, the lower the more extreme the tilt gets.
  scale: 1,    // 2 = 200%, 1.5 = 150%, etc..
  speed: 1000,   // Speed of the enter/exit transition
  transition: true,   // Set a transition on enter/exit.
  axis: null,   // What axis should be disabled. Can be X or Y.
  reset: true,    // If the tilt effect has to be reset on exit.
  easing: "easein",    // Easing on enter/exit.
}

export function TopPlayers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState<GlowContextType>({ globalX: 0, globalY: 0, active: false });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let onRefresh: (() => void) | null = null;

    const raf = requestAnimationFrame(() => {
      try {
        const cards = gsap.utils.toArray<HTMLElement>(".player-card-wrapper");
        if (cards.length < 3) return;

        const centerCard = cards[1];

        gsap.set(cards, {
          x: (i, el) => centerCard.offsetLeft - el.offsetLeft,
          y: (i, el) => centerCard.offsetTop - el.offsetTop,
          rotation: (i) => (i === 0 ? -12 : i === 2 ? 12 : 0),
          rotateY: 180,
          z: -100,
          transformOrigin: "bottom center",
        });

        gsap.to(cards, {
          x: 0,
          y: 0,
          rotation: 0,
          rotateY: 0,
          z: 0,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 65%",
            end: "+=50%",
            scrub: 1,
            invalidateOnRefresh: true,
            // markers: true
          },
        });

        onRefresh = () => {
          gsap.set(cards, {
            x: (i, el) => centerCard.offsetLeft - el.offsetLeft,
            y: (i, el) => centerCard.offsetTop - el.offsetTop,
            rotation: (i) => (i === 0 ? -12 : i === 2 ? 12 : 0),
            rotateY: 180,
            z: -100,
            transformOrigin: "bottom center",
          });
        };

        ScrollTrigger.addEventListener("refresh", onRefresh);

        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      } catch {
        // GSAP/ScrollTrigger failed silently — don't crash the entire page
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      if (onRefresh) {
        ScrollTrigger.removeEventListener("refresh", onRefresh);
      }
    };
  }, []);

  return (
    <GlowContext.Provider value={glow}>
      <div
        ref={containerRef}
        onMouseMove={(e) => setGlow({ globalX: e.clientX, globalY: e.clientY, active: true })}
        onMouseLeave={() => setGlow((prev) => ({ ...prev, active: false }))}
        className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end max-w-7xl mx-auto w-full px-4"
        style={{ perspective: "1200px" }}
      >
        {/* 2nd Place */}
        <div className="col-span-full md:col-span-6 md:col-start-4 xl:col-span-4 xl:col-start-auto order-2 xl:order-1 player-card-wrapper relative z-0 transform-3d aspect-3/4">
          {/* <Tilt style={{ height: "100%", width: "100%" }}> */}
            <PlayerCard rank="2nd" name="GRU" opened="$51,420" prize="$10,000" isFirst={false} />
          {/* </Tilt> */}
        </div>

        {/* 1st Place */}
        <div className="col-span-full md:col-span-6 md:col-start-4 xl:col-span-4 xl:col-start-auto order-1 xl:order-2 player-card-wrapper relative z-10 transform-3d aspect-3/4">
          {/* <Tilt style={{ height: "100%", width: "100%" }}> */}
            <PlayerCard rank="1st" name="DR. NEFARIO" opened="$51,420" prize="$25,000" isFirst={true} />
          {/* </Tilt> */}
        </div>

        {/* 3rd Place */}
        <div className="col-span-full md:col-span-6 md:col-start-4 xl:col-span-4 xl:col-start-auto order-3 xl:order-3 player-card-wrapper relative z-0 transform-3d aspect-3/4">
          {/* <Tilt style={{ height: "100%", width: "100%" }}> */}
            <PlayerCard rank="3rd" name="VEKTOR" opened="$51,420" prize="$5,000" isFirst={false} />
          {/* </Tilt> */}
        </div>
      </div>
    </GlowContext.Provider>
  );
}