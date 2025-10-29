import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAtomValue } from "jotai";
import { activeCategoryAtom } from "../atoms";
import { ProjectItem as ProjectItemType } from "@/types";
import { VideoItem } from "./_items/item.video";
import { ImageItem } from "./_items/item.image";
import { ProgrammingItem } from "./_items/item.programming";
import { ItemPreview } from "./projectGallery.itemPreview";

type ProjectGalleryItemProps = {
  item: ProjectItemType;
  itemId: string;
  isVisible: boolean;
  dimensions?: { width: number; height: number };
  onImageLoad: (itemId: string, img: HTMLImageElement) => void;
  index: number;
  shouldAutoOpen?: boolean;
};

export function ProjectGalleryItem({ 
  item, 
  itemId, 
  isVisible, 
  dimensions, 
  onImageLoad, 
  index,
  shouldAutoOpen = false 
}: ProjectGalleryItemProps) {
  const router = useRouter();
  const activeCategory = useAtomValue(activeCategoryAtom);
  const [isVideoHovered, setIsVideoHovered] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Auto-open if this item matches the URL slug
  useEffect(() => {
    if (shouldAutoOpen && !isPreviewOpen) {
      setIsPreviewOpen(true);
    }
  }, [shouldAutoOpen]);

  const handleItemClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Update URL without triggering navigation
    const category = activeCategory === "*" ? item.category : activeCategory;
    const newUrl = `/projects/${category}/${item.dataFancybox}`;
    window.history.pushState({}, "", newUrl);
    
    setIsPreviewOpen(true);
  };

  const handlePreviewClose = () => {
    setIsPreviewOpen(false);
    
    // Reset URL to category view without triggering navigation
    const category = activeCategory === "*" ? item.category : activeCategory;
    const resetUrl = activeCategory === "*" ? "/projects" : `/projects/${category}`;
    window.history.pushState({}, "", resetUrl);
  };

  if (item.contentType === "video") {
    return (
      <>
        <div onClick={handleItemClick}>
          <VideoItem
            item={item}
            itemId={itemId}
            isVisible={isVisible}
            dimensions={dimensions}
            isVideoHovered={isVideoHovered}
            onImageLoad={onImageLoad}
            onMouseEnter={() => setIsVideoHovered(true)}
            onMouseLeave={() => setIsVideoHovered(false)}
            index={index}
          />
        </div>
        <ItemPreview item={item} isOpen={isPreviewOpen} onClose={handlePreviewClose} />
      </>
    );
  }

  if (item.contentType === "image") {
    return (
      <>
        <div onClick={handleItemClick}>
          <ImageItem item={item} itemId={itemId} isVisible={isVisible} dimensions={dimensions} onImageLoad={onImageLoad} index={index} />
        </div>
        <ItemPreview item={item} isOpen={isPreviewOpen} onClose={handlePreviewClose} />
      </>
    );
  }

  if (item.contentType === "programming") {
    return (
      <>
        <div onClick={handleItemClick}>
          <ProgrammingItem item={item} itemId={itemId} isVisible={isVisible} dimensions={dimensions} onImageLoad={onImageLoad} index={index} />
        </div>
        <ItemPreview item={item} isOpen={isPreviewOpen} onClose={handlePreviewClose} />
      </>
    );
  }

  return null;
}