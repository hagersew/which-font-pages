'use client';

import { HeroDemo } from '@/components/demo/HeroDemo';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { StoreBadgeLinks } from '@/components/ui/StoreBadgeLinks';
import { StoreTextLinks } from '@/components/ui/StoreTextLinks';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { easeOut } from '@/lib/motion';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const demoY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 40]);
  const demoRotate = useTransform(
    scrollYProgress,
    [0, 0.6],
    [reduced ? 0 : -1, 0],
  );

  const items = [
    { delay: 0, key: 'badge' },
    { delay: 0.1, key: 'heading' },
    { delay: 0.2, key: 'text' },
    { delay: 0.3, key: 'cta' },
  ];

  return (
    <section
      ref={ref}
      className="grain hero-mesh relative overflow-hidden border-b border-border-subtle pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="hero-glow hero-glow-1" aria-hidden />
      <div className="hero-glow hero-glow-2" aria-hidden />
      <div className="relative z-[2] mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 text-center md:px-6">
        {items.map((item) => (
          <motion.div
            key={item.key}
            className="flex flex-col items-center"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              ease: easeOut,
              delay: reduced ? 0 : item.delay,
            }}
          >
            {item.key === 'badge' && (
              <span className="sticker sticker-blue">
                <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                Available on
                <StoreTextLinks linkClassName="underline underline-offset-2" />
              </span>
            )}
            {item.key === 'heading' && (
              <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-6xl lg:text-7xl">
                Identify Any{' '}
                <span className="squiggle-underline">Font</span> Instantly
              </h1>
            )}
            {item.key === 'text' && (
              <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
                &ldquo;Which Font?&rdquo; helps developers and designers
                instantly inspect fonts, typography, and styling information
                directly from any webpage.
              </p>
            )}
            {item.key === 'cta' && (
              <div className="flex flex-wrap items-center justify-center gap-4">
                <StoreBadgeLinks />
                <PrimaryButton
                  variant="secondary"
                  className="px-6 py-3 text-base"
                  onClick={() =>
                    document
                      .getElementById('how-it-works')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  See How It Works
                </PrimaryButton>
              </div>
            )}
          </motion.div>
        ))}

        <motion.div
          className="mt-6 w-full max-w-5xl"
          style={{ y: demoY, rotate: demoRotate }}
        >
          <HeroDemo />
        </motion.div>
      </div>
    </section>
  );
}
