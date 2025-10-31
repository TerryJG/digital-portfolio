"use client";
import { useMemo } from "react";
import { useAtomValue } from "jotai";
import { activeCategoryDataAtom } from "../atoms";
import { motion } from "motion/react";

export function ProjectGalleryBackgroundGradient() {
  const activeCategoryData = useAtomValue(activeCategoryDataAtom);

  const accentColor = useMemo(() => activeCategoryData?.accentColor || "#f59e0b", [activeCategoryData?.accentColor]);

  return (
    <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none">
      {/* Base neutral background - always present */}
      <div className="absolute inset-0 w-full h-full bg-neutral-100" />

      {/* Animated accent color overlay */}
      <motion.div
        key="gradient-overlay"
        initial={false}
        animate={{
          background: `radial-gradient(ellipse at top right, ${accentColor}25 10%, ${accentColor}10 25%, transparent 50%)`,
        }}
        transition={{
          duration: 0.6,
          ease: [0.4, 0.0, 0.2, 1],
        }}
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}
