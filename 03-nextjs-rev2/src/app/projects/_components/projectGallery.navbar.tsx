"use client";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAtom, useAtomValue } from "jotai";
import { activeCategoryAtom, activeCategoryDataAtom } from "../atoms";
import { useFetch } from "@/hooks/useFetch";
import { CategoryTypes } from "@/types";
import { Button } from "@/components/ui";
import {
  FaCode,
  FaImage,
  FaPlay,
  FaCircleArrowRight,
} from "react-icons/fa6";
import { useDeviceInfo } from "@/hooks/useDeviceInfo";
import { NavBar } from "@/components/ui/NavBar";
import { CategoryButton, CategoryMenu } from "../_components/projectGallery.categoryButton";

export function ProjectGalleryNavBar() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useAtom(activeCategoryAtom);
  const activeCategoryData = useAtomValue(activeCategoryDataAtom);
  const { isMobileDevice } = useDeviceInfo();
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: categoriesData } =
    useFetch<{ categoryData: CategoryTypes[] }>("/api/categories");

  const categories = useMemo(() => {
    const filtered =
      categoriesData?.categoryData?.filter((cat) => !cat.isArchived) || [];
    return filtered.sort((a, b) => {
      const dateA = new Date(a.lastUpdated || 0).getTime();
      const dateB = new Date(b.lastUpdated || 0).getTime();
      return dateB - dateA;
    });
  }, [categoriesData]);

  const handleCategoryChange = (slug: string) => {
    setActiveCategory(slug);
    const url = slug === "*" ? "/projects" : `/projects/${slug}`;
    router.push(url);
    setDialogOpen(false);
  };

  const contentTypeButtons = [
    { slug: "*", label: "All", icon: <FaCircleArrowRight /> },
    { slug: "video", label: "Video Editing", icon: <FaPlay /> },
    { slug: "image", label: "Graphic Design", icon: <FaImage /> },
    { slug: "programming", label: "Programming", icon: <FaCode /> },
  ];

  const activeCategoryAccentColor = activeCategoryData?.accentColor || "#f59e0b";
  const activeCategoryTextColor = activeCategoryData?.primaryColor || "#ffffff";

  return (
    <NavBar
      title="Projects"
      icons={[<FaImage key="image" />, <FaPlay key="play" />, <FaCode key="code" />]}
      borderColor={activeCategoryAccentColor}
      textColor={activeCategoryTextColor}
    >
      {/* Content Type Buttons */}
      <div className="flex w-full flex-wrap justify-center gap-2">
        {contentTypeButtons.map((btn) => (
          <Button
            key={btn.slug}
            variant={activeCategory === btn.slug ? "default" : "outline"}
            onClick={() => handleCategoryChange(btn.slug)}
            className="flex-1 min-w-fit"
          >
            {btn.icon}
            {btn.label}
          </Button>
        ))}
      </div>

      {/* Categories — Desktop inline / Mobile dialog */}
      {isMobileDevice ? (
        <CategoryMenu
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          open={dialogOpen}
          onOpenChange={setDialogOpen}
        />
      ) : (
        <div className="flex w-full flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <CategoryButton
              key={category._id}
              category={category}
              isActive={activeCategory === category.slug}
              onClick={() => handleCategoryChange(category.slug)}
            />
          ))}
        </div>
      )}
    </NavBar>
  );
}