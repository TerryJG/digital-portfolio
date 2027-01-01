import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { FaImage, FaPlay, FaCode } from "react-icons/fa6";
import { getIconSrc } from "@/assets";
import { ProjectItem } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { ItemPreview } from "./projectGallery.itemPreview";

type ProjectGalleryCardProps = {
  item?: ProjectItem;
  dataFancybox?: string;
  itemId?: string;
  index?: number;
  className?: string;
};

export function ProjectGalleryCard({ item: itemProp, dataFancybox, itemId, index = 0, className }: ProjectGalleryCardProps) {
  const [item, setItem] = useState<ProjectItem | null>(itemProp || null);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(!itemProp);

  // Fetch item if dataFancybox or itemId is provided
  useEffect(() => {
    const fetchItem = async () => {
      if (itemProp) {
        setItem(itemProp);
        setIsLoading(false);
        return;
      }

      const identifier = dataFancybox || itemId;
      if (!identifier) {
        setIsLoading(false);
        return;
      }

      try {
        const endpoint = `/api/item/${identifier}`;
        const response = await fetch(endpoint);
        const data = await response.json();

        if (data.isStatusOK && data.contentData) {
          setItem(data.contentData);
        }
      } catch (error) {
        console.error("Error fetching item:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchItem();
  }, [itemProp, dataFancybox, itemId]);

  // Load image
  useEffect(() => {
    if (!item?.imgSrc) return;

    const img = new window.Image();
    img.src = item.imgSrc;
    img.onload = () => {
      setIsImageLoaded(true);
    };
  }, [item?.imgSrc]);

  const getContentTypeIcon = () => {
    if (!item) return null;
    switch (item.contentType) {
      case "video":
        return <FaPlay className="size-5" />;
      case "image":
        return <FaImage className="size-5" />;
      case "programming":
        return <FaCode className="size-5" />;
      default:
        return null;
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsPreviewOpen(true);
  };

  const handlePreviewClose = () => {
    setIsPreviewOpen(false);
  };

  // Show loading state
  if (isLoading || !item) {
    return (
      <div className={`flex gap-4 rounded-lg bg-neutral-800 p-4 ${className || ""}`}>
        <Skeleton className="h-28 w-58 shrink-0 rounded-lg bg-neutral-50" />
        <div className="flex flex-1 flex-col justify-center gap-2">
          <Skeleton className="h-6 w-2/4 bg-neutral-300" />
          <Skeleton className="h-4 w-3/4 bg-neutral-400" />
          <Skeleton className="h-4 w-2/3 bg-neutral-500" />
        </div>
      </div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        onClick={handleClick}
        className={`group flex cursor-pointer gap-4 rounded-lg bg-neutral-800 p-4 shadow-md transition-all hover:shadow-xl ${className || ""}`}
      >
        {/* Thumbnail - Left Side */}
        <div className="relative h-32 shrink-0 overflow-hidden rounded-lg bg-neutral-800">
          {!isImageLoaded && <Skeleton className="h-full w-full" />}

          {isImageLoaded && (
            <motion.img
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="h-full w-full object-cover"
              src={item.imgSrc}
              alt={item.imgSrcAlt || item.title}
            />
          )}

          {/* Content Type Badge */}
          <div className="absolute top-1 right-1 rounded-md bg-neutral-800/90 p-1.5 text-white">{getContentTypeIcon()}</div>
        </div>

        {/* Content - Right Side */}
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          {/* Title */}
          <h3 className="mb-1 line-clamp-1 text-xl font-semibold text-white">{item.title}</h3>

          {/* Description */}
          {item.description && <p className="text-md mb-2 line-clamp-2 text-neutral-300">{item.description}</p>}

          {/* Tools Used */}
          {item.icons && item.icons.length > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex flex-wrap gap-1.5">
                {item.icons.map((icon, idx) => {
                  const iconSrc = getIconSrc(icon);
                  return iconSrc ? <Image key={idx} src={iconSrc} alt={icon} width={20} height={20} className="h-5 w-5" title={icon} /> : null;
                })}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Item Preview Drawer */}
      <ItemPreview item={item} isOpen={isPreviewOpen} onClose={handlePreviewClose} />
    </>
  );
}
