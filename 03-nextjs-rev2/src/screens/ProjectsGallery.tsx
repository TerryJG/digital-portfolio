"use client";
import { usePageNavigation } from "@/hooks/usePageNavigation";
import { ProjectGalleryGrid } from "@/app/projects/_components/projectGallery.grid";
import { useEffect } from "react";
import { useSetAtom } from "jotai";
import { activeCategoryAtom, activeItemAtom, activeCategoryDataAtom } from "@/app/projects/atoms";

export default function ProjectsGallery() {
  const { navigateTo } = usePageNavigation();
  const setActiveCategory = useSetAtom(activeCategoryAtom);
  const setActiveItem = useSetAtom(activeItemAtom);
  const setActiveCategoryData = useSetAtom(activeCategoryDataAtom);

  // Reset category state when entering projects
  useEffect(() => {
    setActiveCategory("*");
    setActiveItem(null);
    setActiveCategoryData(null);
  }, [setActiveCategory, setActiveItem, setActiveCategoryData]);

  return (
    <main className="h-full w-full overflow-auto">
      <div className="p-4">
        <button
          onClick={() => navigateTo("landing")}
          className="mb-4 rounded-lg bg-neutral-700 px-4 py-2 text-neutral-100 hover:bg-neutral-600"
        >
          Back to Landing
        </button>
        <ProjectGalleryGrid />
      </div>
    </main>
  );
}
