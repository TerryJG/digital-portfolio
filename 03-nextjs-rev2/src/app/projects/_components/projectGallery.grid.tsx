"use client";
import { AnimatePresence, motion } from "motion/react";
import { useAtomValue } from "jotai";
import { activeCategoryAtom, activeCategoryDataAtom, projectsLoadingAtom, activeItemAtom } from "../atoms";
import { ProjectGalleryItem } from "./projectGallery.item";
import { useProjectGallery } from "@/hooks/useProjectGallery";
import { CategoryInfo } from "./projectGallery.categoryInfo";
import { ProjectGalleryBackgroundGradient } from "./projectGallery.backgroundGradient";

export function ProjectGalleryGrid() {
  const activeCategory = useAtomValue(activeCategoryAtom);
  const activeCategoryData = useAtomValue(activeCategoryDataAtom);
  const activeItem = useAtomValue(activeItemAtom);
  const isTransitioning = useAtomValue(projectsLoadingAtom);

  const { visibleItems, itemDimensions, columns, allItems, isLoading, handleImageLoad, handleVideoHover } = useProjectGallery(activeCategory);

  // Show loading state during transitions or initial load
  if (isLoading || isTransitioning) {
    return (
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full w-full items-center justify-center">
        <p className="text-neutral-500">Loading...</p>
      </motion.section>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.section
        key={`gallery-${activeCategory}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative h-full w-full overflow-y-auto p-4"
      >
        <CategoryInfo category={activeCategoryData} />

        <div className="flex gap-4">
          {columns.map((columnItems, colIndex) => (
            <div key={colIndex} className="flex flex-1 flex-col gap-4">
              {columnItems.map((item) => {
                const itemId = item._id;
                return (
                  <ProjectGalleryItem
                    key={itemId}
                    item={item}
                    itemId={itemId}
                    isVisible={visibleItems.has(itemId)}
                    dimensions={itemDimensions[itemId]}
                    onImageLoad={handleImageLoad}
                    index={allItems.indexOf(item)}
                    shouldAutoOpen={activeItem === item.dataFancybox}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </motion.section>
    </AnimatePresence>
  );
}