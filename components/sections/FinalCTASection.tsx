'use client';

import { StoreBadgeLinks } from '@/components/ui/StoreBadgeLinks';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { easeOut } from '@/lib/motion';
import { motion } from 'framer-motion';

export function FinalCTASection() {
  const reduced = useReducedMotion();

  return (
    <section className="border-t border-border-subtle py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          className="cta-gradient-bg relative overflow-hidden rounded-3xl border-2 border-ink px-8 py-16 text-center shadow-chunky-lg md:px-16 md:py-20"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: easeOut }}
        >
          <span
            className="sticker absolute left-8 top-8 hidden font-display text-lg normal-case md:inline-flex"
            style={{ rotate: '-6deg' }}
            aria-hidden
          >
            Aa
          </span>
          <span
            className="sticker sticker-coral absolute right-10 top-12 hidden md:inline-flex"
            style={{ rotate: '4deg' }}
            aria-hidden
          >
            100% Free
          </span>
          <span
            className="sticker sticker-mint absolute bottom-10 left-14 hidden md:inline-flex"
            style={{ rotate: '3deg' }}
            aria-hidden
          >
            One-click CSS
          </span>
          <div className="relative z-[1]">
            <h2 className="mb-4 font-display text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              Start Inspecting Fonts Today
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-base text-white/85 md:text-lg">
              Install &ldquo;Which Font?&rdquo; and instantly discover
              typography details across the web.
            </p>
            <StoreBadgeLinks variant="light" className="justify-center" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
