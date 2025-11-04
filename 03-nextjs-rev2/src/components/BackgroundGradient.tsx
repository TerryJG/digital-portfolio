"use client";
import { motion } from "motion/react";

const directionMap = {
  "top-right": "ellipse at top right",
  "top-left": "ellipse at top left",
  "bottom-right": "ellipse at bottom right",
  "bottom-left": "ellipse at bottom left",
  "top": "ellipse at top",
  "bottom": "ellipse at bottom",
  "left": "ellipse at left",
  "right": "ellipse at right",
  "center": "ellipse at center",
};

export function BackgroundGradient({
  accentColor = "#f59e0b",
  direction = "top-right",
}: {
  accentColor?: string;
  direction?: "top-right" | "top-left" | "bottom-right" | "bottom-left" | "top" | "bottom" | "left" | "right" | "center";
}) {
  const gradientPosition = directionMap[direction];

  return (
    <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none">
      {/** Base neutral background - always present
       * bg-neutral-100 can be applied here, but since it is already defined at the app root's layout, it is omitted. **/}
      <div className="absolute inset-0 w-full h-full" />

      {/* Animated accent color overlay */}
      <motion.div
        key="gradient-overlay"
        initial={false}
        animate={{
          background: `radial-gradient(${gradientPosition}, ${accentColor}25 10%, ${accentColor}10 25%, transparent 50%)`,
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
