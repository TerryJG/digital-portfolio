"use client";
import { useAtomValue } from "jotai";
import { activeCategoryDataAtom, activeCategoryAtom } from "../atoms";
import { motion, AnimatePresence } from "motion/react";
import { useMemo } from "react";

export function ProjectGalleryBackgroundGradient() {
  const activeCategoryData = useAtomValue(activeCategoryDataAtom);
  const activeCategory = useAtomValue(activeCategoryAtom);
  
  // Default colors for content type categories
  const defaultColors: { [key: string]: string } = {
    "*": "#6b7280", // neutral gray
    "video": "#ef4444", // red
    "image": "#3b82f6", // blue
    "programming": "#10b981", // green
  };

  const accentColor = useMemo(() => 
    activeCategoryData?.accentColor || defaultColors[activeCategory] || "#6b7280",
    [activeCategoryData?.accentColor, activeCategory, defaultColors]
  );

  return (
    <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none">
      {/* Base neutral background - always present */}
      <div className="absolute inset-0 w-full h-full bg-neutral-100" />
      
      {/* Animated accent color overlay with key to prevent remounting */}
      <motion.div
        key="gradient-overlay"
        initial={false}
        animate={{ 
          background: `radial-gradient(ellipse at top right, ${accentColor}25 10%, ${accentColor}10 25%, transparent 50%)` 
        }}
        transition={{ 
          duration: 0.6, 
          ease: [0.4, 0.0, 0.2, 1] // Custom easing for smoother transition
        }}
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}