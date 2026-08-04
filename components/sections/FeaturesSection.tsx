"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { features } from "@/content/landing";
import { cn } from "@/lib/cn";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { motion } from "framer-motion";

const ICON_CHIP_COLORS = [
  "bg-accent-coral",
  "bg-accent-amber",
  "bg-accent-mint",
  "bg-brand-400",
] as const;

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="section-dots border-t border-border-subtle py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Features"
          title="Everything you need to inspect typography"
          description="A premium developer tool built for precision, speed, and clarity."
          align="center"
          className="mb-12 md:mb-16"
        />

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-80px" }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                className={cn(index === 0 && "lg:col-span-2")}
              >
                <div className="glass-card group h-full p-6">
                  <div
                    className={cn(
                      "feature-icon-wrap mb-4 transition-transform group-hover:scale-110 group-hover:-rotate-6",
                      ICON_CHIP_COLORS[index % ICON_CHIP_COLORS.length],
                    )}
                  >
                    <Icon size={20} />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-bold">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
