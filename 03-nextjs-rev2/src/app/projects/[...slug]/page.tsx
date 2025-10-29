"use client";
import { ProjectGalleryGrid } from "../_components/projectGallery.grid";
import { use, useEffect } from "react";
import { useSetAtom } from "jotai";
import { activeCategoryAtom, activeItemAtom, activeCategoryDataAtom, projectsLoadingAtom } from "../atoms";
import { loaderVisibleAtom, loaderTextAtom } from "@/components/ui/Loader";
import { useFetch } from "@/hooks/useFetch";
import { CategoryTypes } from "@/types";

export default function ProjectsSlugPage({ 
  params 
}: { 
  params: Promise<{ slug?: string[] }> 
}) {
  const { slug } = use(params);
  const setActiveCategory = useSetAtom(activeCategoryAtom);
  const setActiveItem = useSetAtom(activeItemAtom);
  const setActiveCategoryData = useSetAtom(activeCategoryDataAtom);
  const setProjectsLoading = useSetAtom(projectsLoadingAtom);
  const setLoaderVisible = useSetAtom(loaderVisibleAtom);
  const setLoaderText = useSetAtom(loaderTextAtom);

  const { data: categoriesData, loading: categoriesLoading } = useFetch<{ categoryData: CategoryTypes[] }>("/api/categories");
  const categories = categoriesData?.categoryData?.filter((cat) => !cat.isArchived) || [];

  useEffect(() => {
    if (categoriesLoading) return;

    const category = slug?.[0] || "*";
    const item = slug?.[1] || null;

    // Only show loader and set loading state when changing categories (not items)
    const currentCategory = category;
    const previousCategory = document.documentElement.getAttribute('data-current-category');
    
    if (previousCategory !== currentCategory) {
      setProjectsLoading(true);
      setLoaderVisible(true);
      setLoaderText("Loading projects...");
      document.documentElement.setAttribute('data-current-category', currentCategory);
    }

    setActiveCategory(category);
    setActiveItem(item);

    // Simplified logic: Only set category data for custom categories
    const isCustomCategory = !["video", "image", "programming", "*"].includes(category);
    const categoryData = isCustomCategory ? categories.find((cat) => cat.slug === category) : null;
    
    setActiveCategoryData(categoryData || null);

    // Set appropriate loader text
    if (previousCategory !== currentCategory) {
      const categoryLabels: { [key: string]: string } = {
        "*": "All",
        "video": "Video Editing items...", 
        "image": "Graphic Design items...",
        "programming": "Programming items..."
      };
      
      const categoryLabel = categoryLabels[category] || categoryData?.title || category;
      setLoaderText(`Loading ${categoryLabel} projects...`);

      // Small delay to ensure smooth transition
      const timer = setTimeout(() => {
        setProjectsLoading(false);
        setLoaderVisible(false);
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [slug, categories, categoriesLoading, setActiveCategory, setActiveItem, setActiveCategoryData, setProjectsLoading, setLoaderVisible, setLoaderText]);

  return <ProjectGalleryGrid />;
}