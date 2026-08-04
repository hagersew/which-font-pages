"use client";

import { AnimatedCursor } from "@/components/demo/AnimatedCursor";
import { BrowserMockup } from "@/components/demo/BrowserMockup";
import { HighlightRing } from "@/components/demo/HighlightRing";
import { InspectCardDemo } from "@/components/demo/InspectCardDemo";
import { heroDemoInspectData } from "@/content/landing";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiMousePointer } from "react-icons/fi";

type DemoPhase = "idle" | "hover" | "inspect" | "copy";

const PHASE_ORDER: DemoPhase[] = ["idle", "hover", "inspect", "copy"];
const PHASE_DURATIONS: Record<DemoPhase, number> = {
  idle: 1000,
  hover: 1200,
  inspect: 2000,
  copy: 1600,
};

const POSTERS = ["Off Campus", "Dutton Ranch", "Paradise"];

export function HeroDemo() {
  const reduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 1023px)").matches;
  });
  const [phase, setPhase] = useState<DemoPhase>("idle");
  const [cursor, setCursor] = useState({ x: 120, y: 160 });

  const sceneRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const animating = !reduced && !isMobile;

  // Phase loop
  useEffect(() => {
    if (!animating) return;
    const timer = setTimeout(() => {
      setPhase((p) => PHASE_ORDER[(PHASE_ORDER.indexOf(p) + 1) % PHASE_ORDER.length]);
    }, PHASE_DURATIONS[phase]);
    return () => clearTimeout(timer);
  }, [phase, animating]);

  // Cursor targets are measured from real elements, so they stay correct
  // at any viewport width.
  useEffect(() => {
    if (!animating) return;

    const measure = () => {
      const scene = sceneRef.current;
      if (!scene) return;
      const s = scene.getBoundingClientRect();
      let target = { x: s.width * 0.28, y: s.height * 0.55 };

      if ((phase === "hover" || phase === "inspect") && titleRef.current) {
        const r = titleRef.current.getBoundingClientRect();
        target = {
          x: r.left - s.left + r.width * 0.65,
          y: r.top - s.top + r.height * 0.65,
        };
      } else if (phase === "copy" && panelRef.current) {
        const r = panelRef.current.getBoundingClientRect();
        // Aim at the "Copy styles" button in the card footer.
        target = {
          x: r.left - s.left + r.width * 0.33,
          y: r.bottom - s.top - 26,
        };
      }
      setCursor(target);
    };

    // Wait a frame so newly-mounted elements (panel) have laid out.
    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    if (sceneRef.current) ro.observe(sceneRef.current);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [phase, animating]);

  if (isMobile || reduced) {
    return (
      <BrowserMockup url="imdb.com/top10">
        <Image
          src="/preview-1.png"
          alt="Which Font? extension inspecting typography on a webpage"
          width={800}
          height={500}
          className="h-auto w-full"
          priority
        />
      </BrowserMockup>
    );
  }

  const showHighlight = phase !== "idle";
  const inspecting = phase === "inspect" || phase === "copy";
  const clicking = phase === "inspect" || phase === "copy";

  return (
    <BrowserMockup url="imdb.com/top10">
      <div ref={sceneRef} className="relative flex gap-5 p-6">
        {/* Fake webpage */}
        <div className="min-w-0 flex-1">
          <p className="mb-4 text-xs font-medium uppercase tracking-wider text-stone-400">
            Top 10 on IMDb this week
          </p>
          <div ref={titleRef} className="relative mb-6 inline-block">
            <h3 className="text-2xl font-bold text-white">The Boys</h3>
            <AnimatePresence>
              {showHighlight && <HighlightRing className="inset-[-4px]" />}
            </AnimatePresence>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {POSTERS.map((title) => (
              <div key={title} className="rounded-lg bg-white/10 p-3">
                <div className="mb-2 aspect-[2/3] rounded bg-white/15" />
                <p className="truncate text-xs text-stone-300">{title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Docked inspector panel */}
        <div className="w-[272px] shrink-0">
          <AnimatePresence mode="wait" initial={false}>
            {inspecting ? (
              <motion.div
                key="card"
                ref={panelRef}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <InspectCardDemo
                  data={heroDemoInspectData}
                  showCopiedFlash={phase === "copy"}
                />
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex h-full min-h-[280px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-stone-300 px-4 text-center"
              >
                <FiMousePointer className="h-5 w-5 text-stone-400" />
                <p className="text-xs font-medium text-stone-400">
                  Hover any text to inspect its font
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatedCursor x={cursor.x} y={cursor.y} clicking={clicking} />
      </div>
    </BrowserMockup>
  );
}
