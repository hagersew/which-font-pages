"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  CHROME_STORE_REVIEWS_URL,
  stats,
  testimonials,
} from "@/content/landing";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motion";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiStar } from "react-icons/fi";

const STAT_CHIP_VARIANTS = [
  "sticker-coral",
  "sticker-mint",
  "sticker-blue",
] as const;

export function SocialProofSection() {
  const reduced = useReducedMotion();

  return (
    <section className="section-dots border-t border-border-subtle py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.div {...fadeUp} className="mb-12">
          <SectionHeader
            eyebrow="User reviews"
            title="What users are saying"
            description="Real reviews from the Chrome Web Store — 5.0 average rating."
            align="center"
          />
        </motion.div>

        <motion.div
          className="mb-14 flex flex-wrap items-end justify-center gap-6 md:gap-10"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-80px" }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="flex flex-col items-center gap-2"
            >
              <span
                className={cn(
                  "sticker px-4 py-1.5 font-display text-2xl normal-case tracking-normal",
                  STAT_CHIP_VARIANTS[index % STAT_CHIP_VARIANTS.length],
                )}
                style={
                  reduced
                    ? undefined
                    : { rotate: `${[-3, 2, -1.5][index % 3]}deg` }
                }
              >
                {stat.value}
              </span>
              <span className="text-sm font-medium text-muted">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mb-12 grid gap-6 md:grid-cols-2"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-80px" }}
        >
          {testimonials.map((t, index) => (
            <motion.blockquote
              key={t.author}
              variants={staggerItem}
              className="glass-card flex h-full flex-col p-6"
              style={
                reduced
                  ? undefined
                  : { rotate: `${[-1, 0.75, -0.5][index % 3]}deg` }
              }
            >
              <div className="mb-3 flex gap-0.5 text-accent-amber">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-ink/90">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer>
                <cite className="not-italic">
                  <span className="block text-sm font-semibold">{t.author}</span>
                  <span className="text-xs text-muted">{t.role}</span>
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>

        <motion.div {...fadeUp} className="flex justify-center">
          <a
            href={CHROME_STORE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sticker sticker-blue inline-flex items-center gap-1.5"
          >
            Read all reviews on the Chrome Web Store
            <FiArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
