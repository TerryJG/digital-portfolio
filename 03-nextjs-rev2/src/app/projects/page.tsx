"use client";
import { useEffect } from "react";
import { useSetAtom } from "jotai";
import { activeCategoryAtom, activeItemAtom, activeCategoryDataAtom } from "./atoms";
import { ProjectGalleryGrid } from "./_components/projectGallery.grid";
import { usePageTransition } from "@/hooks/usePageTransition";

export default function ProjectsPage() {
  const setActiveCategory = useSetAtom(activeCategoryAtom);
  const setActiveItem = useSetAtom(activeItemAtom);
  const setActiveCategoryData = useSetAtom(activeCategoryDataAtom);
  const transition = usePageTransition();

  // Reset categoryInfo to none when at root route (/projects)
  useEffect(() => {
    setActiveCategory("*");
    setActiveItem(null);
    setActiveCategoryData(null);
    
    transition.hide();
  }, [setActiveCategory, setActiveItem, setActiveCategoryData, transition]);

  return <ProjectGalleryGrid />;
}