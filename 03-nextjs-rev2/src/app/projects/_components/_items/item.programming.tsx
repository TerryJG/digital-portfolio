import Image from "next/image";
import { FaCode } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";
import { getIconSrc } from "@/assets";
import { ProjectItem } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";

type ProgrammingItemProps = {
  item: ProjectItem;
  itemId: string;
  isVisible: boolean;
  dimensions?: { width: number; height: number };
  onImageLoad: (itemId: string, img: HTMLImageElement) => void;
  index: number;
  mode?: "gallery" | "preview"; // The item component have two modes, "Gallery" and "Preview", to combine both the ProjectGallery item UI and PreviewItem UI
};

export function ProgrammingItem({
  item,
  itemId,
  isVisible,
  dimensions,
  onImageLoad,
  index,
  mode = "gallery",
}: ProgrammingItemProps) {
  const getItemHref = () => {
    if ("href" in item && item.href) {
      return item.href;
    }
    return "#";
  };

  // Check for web programming items using itemType or subType
  const itemTypeOrSubType = ("itemType" in item ? item.itemType : "") || ("subType" in item ? item.subType : "");
  const isProgrammingWeb =
    item.contentType === "programming" &&
    itemTypeOrSubType !== undefined &&
    itemTypeOrSubType !== null &&
    (String(itemTypeOrSubType).toLowerCase() === "website" || 
     String(itemTypeOrSubType).toLowerCase() === "web application" ||
     String(itemTypeOrSubType).toLowerCase() === "web app");

  // Preview mode - iframe or image
  if (mode === "preview") {
    if (isProgrammingWeb && "href" in item && item.href) {
      return (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full rounded-lg overflow-hidden bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <iframe
            src={item.href}
            className="h-full w-full"
            title={item.title}
            sandbox="allow-scripts allow-same-origin allow-forms"
          />
        </motion.div>
      );
    }

    if (isProgrammingWeb) {
      return (
        <div className="flex h-full w-full items-center justify-center text-neutral-500">
          <p>No preview available</p>
        </div>
      );
    }

    // Non-web programming items show image
    return (
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="max-h-full max-w-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.imgSrc}
          alt={item.imgSrcAlt || item.title}
          className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-2xl"
        />
      </motion.div>
    );
  }

  // Gallery mode - thumbnail grid item
  return (
    <motion.a
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      href={getItemHref()}
      className="project-item programming-item relative mb-4 cursor-pointer break-inside-avoid overflow-hidden rounded-lg"
      style={{ aspectRatio: dimensions ? `${dimensions.width}/${dimensions.height}` : "auto" }}
      data-category={item.category}
      data-content-type="programming"
    >
      <img
        id={itemId}
        className="hidden"
        src={item.imgSrc}
        alt={item.imgSrcAlt || item.title}
        onLoad={(e) => onImageLoad(itemId, e.target as HTMLImageElement)}
      />

      <AnimatePresence>
        {!isVisible && (
          <motion.div
            key={`${itemId}-skeleton`}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 h-full w-full"
          >
            <Skeleton className="h-full w-full" />
          </motion.div>
        )}
      </AnimatePresence>

      {isVisible && (
        <motion.img
          key={`${itemId}-thumbnail`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="project-item-thumbnail w-full rounded-lg object-cover shadow-lg"
          src={item.imgSrc}
          alt={item.imgSrcAlt || item.title}
        />
      )}

      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="top-row flex items-center gap-1 self-end rounded-bl-lg bg-neutral-800/80 p-2 text-white"
        >
          <span className="project-item-contentType flex">
            <FaCode className="size-4" />
          </span>
          {item.icons && item.icons.length > 0 && (
            <>
              <p className="text-xs">•</p>
              <span className="project-item-icons flex gap-1">
                {item.icons.map((icon, index) => {
                  const iconSrc = getIconSrc(icon);
                  return iconSrc ? (
                    <Image key={index} src={iconSrc} alt={icon} width={16} height={16} className="h-4 w-4" />
                  ) : null;
                })}
              </span>
            </>
          )}
        </motion.div>
      </div>
    </motion.a>
  );
}