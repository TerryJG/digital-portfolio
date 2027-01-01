"use client";
import { useEffect } from "react";
import { useSetAtom } from "jotai";
import { activeCategoryAtom, activeItemAtom, activeCategoryDataAtom } from "./atoms";
import { ProjectGalleryGrid } from "./_components/projectGallery.grid";

export default function ProjectsPage() {
  const setActiveCategory = useSetAtom(activeCategoryAtom);
  const setActiveItem = useSetAtom(activeItemAtom);
  const setActiveCategoryData = useSetAtom(activeCategoryDataAtom);

  // Reset categoryInfo to none when at root route (/projects)
  useEffect(() => {
    setActiveCategory("*");
    setActiveItem(null);
    setActiveCategoryData(null);
  }, [setActiveCategory, setActiveItem, setActiveCategoryData]);

  return <ProjectGalleryGrid />;
}
