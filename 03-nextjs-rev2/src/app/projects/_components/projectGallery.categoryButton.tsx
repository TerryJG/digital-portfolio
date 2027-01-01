"use client";
import { useState } from "react";
import { Button } from "@/components/ui";
import { CategoryTypes } from "@/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FaFilter } from "react-icons/fa6";

export function CategoryButton({ category, isActive, onClick }: { category: CategoryTypes; isActive: boolean; onClick: () => void }) {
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
        backgroundColor: isActive ? category.accentColor : isHovered ? category.accentColor : undefined,
      }}
    >
      {category.abbreviatedTitle}
    </Button>
  );
}

export function CategoryMenu({
  categories,
  activeCategory,
  onCategoryChange,
  open,
  onOpenChange,
}: {
  categories: CategoryTypes[];
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full">
          <FaFilter />
          Categories
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[70vh] max-w-[90vw] overflow-y-auto bg-neutral-900 text-white">
        <DialogHeader>
          <DialogTitle>Select Category</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2 py-4">
          {categories.map((category) => (
            <CategoryButton key={category._id} category={category} isActive={activeCategory === category.slug} onClick={() => onCategoryChange(category.slug)} />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
