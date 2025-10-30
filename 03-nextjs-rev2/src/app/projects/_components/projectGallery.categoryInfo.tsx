"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { CategoryTypes } from "@/types";

export function CategoryInfo({ category }: { category: CategoryTypes | null }) {
  return (
    <AnimatePresence mode="wait">
      {category && (
        <motion.div
          key={`category-${category._id}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full mb-8"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <Image
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              src={category.imgSrc || category.fallbackImgSrc}
              alt={`${category.title} Logo`}
              className="h-24 w-auto object-contain"
              width={120}
              height={96}
            />
            <div className="max-w-2xl">
              <p className="text-sm text-neutral-600 leading-relaxed tracking-wide">
                {category.description}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}