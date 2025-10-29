"use client";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAtom, useAtomValue } from "jotai";
import { activeCategoryAtom, activeCategoryDataAtom } from "./atoms";
import { useFetch } from "@/hooks/useFetch";
import { CategoryTypes } from "@/types";
import { Button } from "@/components/ui";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  FaCode,
  FaImage,
  FaPlay,
  FaCircleArrowRight,
  FaFilter,
} from "react-icons/fa6";
import { useDeviceInfo } from "@/hooks/useDeviceInfo";

function CategoryButton({
  category,
  isActive,
  onClick,
}: {
  category: CategoryTypes;
  isActive: boolean;
  onClick: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <Button
      variant={"outline"}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderColor: category.accentColor,
        color: isActive ? "#ffffff" : category.primaryColor,
        backgroundColor: isActive
          ? category.accentColor
          : isHovered
          ? category.accentColor
          : undefined,
      }}
    >
      {category.abbreviatedTitle}
    </Button>
  );
}

export function NavBar() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useAtom(activeCategoryAtom);
  const activeCategoryData = useAtomValue(activeCategoryDataAtom);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { isMobile } = useDeviceInfo();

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
    <nav
      className="flex-center h-fit w-full flex-col gap-3 border-b-4 bg-neutral-900/95 py-4 transition-colors duration-300"
      style={{
        borderBottomColor: activeCategoryAccentColor,
        color: activeCategoryTextColor,
      }}
    >
      <h1 className="flex-center text-3xl font-bold uppercase md:text-4xl">
        <span className="flex gap-1 text-2xl md:text-xl">
          <FaImage />
          <FaPlay />
          <FaCode />
        </span>
        Projects
      </h1>

      <div className="flex w-full flex-col items-center gap-2 px-4">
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
        {isMobile ? (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full">
                <FaFilter />
                Categories
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-neutral-900 text-white max-w-[90vw] max-h-[70vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Select Category</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-2 py-4">
                {categories.map((category) => (
                  <CategoryButton
                    key={category._id}
                    category={category}
                    isActive={activeCategory === category.slug}
                    onClick={() => handleCategoryChange(category.slug)}
                  />
                ))}
              </div>
            </DialogContent>
          </Dialog>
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
      </div>
    </nav>
  );
}
