"use client";

import { ProductShowcaseDemo } from "@/components/demo/ProductShowcaseDemo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { showcaseBullets } from "@/content/landing";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motion";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FiCheck } from "react-icons/fi";

const CHECK_COLORS = [
  "bg-accent-coral",
  "bg-accent-amber",
  "bg-accent-mint",
] as const;

export function ProductShowcaseSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -36]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.98]);
  const imageRotate = useTransform(
    scrollYProgress,
    [0, 0.5],
    [reduced ? 0 : -1.5, reduced ? 0 : -0.5],
  );

  return (
    <section
      id="showcase"
      ref={ref}
      className="border-t border-border-subtle bg-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <motion.div {...fadeUp}>
            <SectionHeader
              eyebrow="Product showcase"
              title="See it in action"
              description="A floating inspector that reveals every typography detail — family, weight, size, and more — without leaving the page."
            />
            <motion.ul
              className="mt-8 flex flex-col gap-4"
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, margin: "-80px" }}
            >
              {showcaseBullets.map((bullet, index) => (
                <motion.li
                  key={bullet}
                  variants={staggerItem}
                  className="flex items-start gap-3"
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink text-ink shadow-chunky-sm",
                      CHECK_COLORS[index % CHECK_COLORS.length],
                    )}
                  >
                    <FiCheck size={13} strokeWidth={3} />
                  </span>
                  <span className="font-medium">{bullet}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            style={{ y: imageY, scale: imageScale, rotate: imageRotate }}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
          >
            <ProductShowcaseDemo />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
