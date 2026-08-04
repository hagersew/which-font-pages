"use client";

import { AnimatedCursor } from "@/components/demo/AnimatedCursor";
import { HighlightRing } from "@/components/demo/HighlightRing";
import { InspectCardDemo } from "@/components/demo/InspectCardDemo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { demoInspectData, howItWorksSteps } from "@/content/landing";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motion";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiChrome, FiMousePointer } from "react-icons/fi";

const STEP_NUMERAL_COLORS = [
  "text-accent-coral",
  "text-accent-amber",
  "text-accent-mint",
] as const;

function StepDemoPanel({ stepId }: { stepId: number }) {
  if (stepId === 1) {
    return (
      <div className="demo-panel flex min-h-[240px] flex-col items-center justify-center gap-4 p-6">
        <div className="demo-surface flex items-center gap-3 rounded-xl border border-[var(--demo-border)] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-600" />
            <span className="h-2 w-2 rounded-full bg-zinc-600" />
            <span className="h-2 w-2 rounded-full bg-zinc-600" />
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-brand-600/20 px-3 py-1.5 ring-2 ring-brand-500">
            <Image src="/logo.png" alt="" width={20} height={20} className="rounded" />
            <span className="text-xs font-medium text-brand-400">Which Font?</span>
          </div>
        </div>
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <FiChrome size={32} className="text-brand-400" />
        </motion.div>
      </div>
    );
  }

  if (stepId === 2) {
    return (
      <div className="demo-panel relative min-h-[240px] p-6">
        <p className="mb-2 text-xs uppercase tracking-wider text-zinc-500">
          Example page
        </p>
        <div className="relative inline-block">
          <h3 className="max-w-full text-lg font-bold text-white sm:text-xl">
            Beautiful Typography Inspection
          </h3>
          <HighlightRing className="inset-[-4px]" />
        </div>
        <p className="mt-3 max-w-sm text-sm text-zinc-400">
          Hover over any element to see a glowing highlight outline.
        </p>
        <AnimatedCursor x={180} y={40} />
        <FiMousePointer
          size={16}
          className="absolute bottom-6 right-6 text-brand-400 opacity-50"
        />
      </div>
    );
  }

  return (
    <div className="demo-panel relative flex min-h-[240px] items-center justify-center p-6">
      <InspectCardDemo data={demoInspectData} />
    </div>
  );
}

export function HowItWorksSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="section-dots border-t border-border-subtle py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.div {...fadeUp} className="mb-12 md:mb-14">
          <SectionHeader
            eyebrow="How it works"
            title="Three steps to typography clarity"
            description="Activate, hover, and inspect — typography details in seconds."
            align="center"
          />
        </motion.div>

        <motion.div
          className="relative grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[repeat(3,minmax(0,1fr))] lg:gap-10"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Dashed connector between cards (desktop only) */}
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-ink/20 md:block"
            aria-hidden
          />
          {howItWorksSteps.map((step, index) => (
            <motion.div key={step.id} variants={staggerItem} className="min-w-0">
              <div className="glass-card flex h-full flex-col gap-4 p-6">
                <span
                  className={cn(
                    "font-display text-5xl font-extrabold",
                    STEP_NUMERAL_COLORS[index % STEP_NUMERAL_COLORS.length],
                  )}
                  style={
                    reduced
                      ? undefined
                      : { transform: `rotate(${index % 2 === 0 ? -3 : 2}deg)` }
                  }
                >
                  {step.id}
                </span>
                <div>
                  <h3 className="mb-1 font-display text-xl font-bold">
                    {step.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
                <div className="mt-auto overflow-hidden rounded-xl border-2 border-ink/10">
                  <StepDemoPanel stepId={step.id} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
