import { useEffect, useRef } from "react";
import Image from "next/image";
import { FaPlay } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";
import { getIconSrc } from "@/assets";
import { ProjectItem } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useAtomValue } from "jotai";
import { activeCategoryAtom } from "../../atoms";

type VideoItemProps = {
  item: ProjectItem;
  itemId: string;
  isVisible: boolean;
  dimensions?: { width: number; height: number };
  isVideoHovered: boolean;
  onImageLoad: (itemId: string, img: HTMLImageElement) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  index: number;
  mode?: "gallery" | "preview"; // The item component have two modes, "Gallery" and "Preview", to combine both the ProjectGallery item UI and PreviewItem UI
};

export function VideoItem({
  item,
  itemId,
  isVisible,
  dimensions,
  isVideoHovered,
  onImageLoad,
  onMouseEnter,
  onMouseLeave,
  index,
  mode = "gallery",
}: VideoItemProps) {
  const activeCategory = useAtomValue(activeCategoryAtom);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    if (mode === "preview" && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      return;
    }

    if (isVideoHovered && videoRef.current) {
      isHoveredRef.current = true;
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    } else if (!isVideoHovered && videoRef.current) {
      isHoveredRef.current = false;
      videoRef.current.pause();
    }
  }, [isVideoHovered, mode]);

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      if (videoRef.current && !isHoveredRef.current) {
        videoRef.current.currentTime = 0;
      }
    }, 2000);
    onMouseLeave();
  };

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    onMouseEnter();
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  const getItemHref = () => {
    const category = activeCategory === "*" ? item.category : activeCategory;
    return `/projects/${category}/${item.dataFancybox}`;
  };

  // Preview mode - full screen video player
  if (mode === "preview") {
    if (!("videoSrc" in item) || !item.videoSrc) {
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

    const isYouTube = item.videoSrc.includes("youtube.com") || item.videoSrc.includes("youtu.be");
    const embedUrl = isYouTube
      ? item.videoSrc.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/")
      : item.videoSrc;

    return (
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full h-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {isYouTube ? (
          <iframe
            src={embedUrl}
            className="w-full h-full rounded-lg shadow-2xl"
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video
            ref={videoRef}
            src={item.videoSrc}
            controls
            className="max-h-[80vh] max-w-full rounded-lg shadow-2xl"
            autoPlay
            loop
          />
        )}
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
      className="project-item video-item relative mb-4 cursor-pointer break-inside-avoid overflow-hidden rounded-lg"
      style={{ aspectRatio: dimensions ? `${dimensions.width}/${dimensions.height}` : "16/9" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-category={item.category}
      data-content-type="video"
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
            className="absolute inset-0 aspect-video h-full w-full"
          >
            <Skeleton className="h-full w-full" />
          </motion.div>
        )}
      </AnimatePresence>

      {isVisible && (
        <motion.img
          key={`${itemId}-thumbnail`}
          initial={{ opacity: 0 }}
          animate={{ opacity: isVideoHovered ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          className="project-item-thumbnail aspect-video w-full rounded-lg object-cover shadow-lg"
          src={item.imgSrc}
          alt={item.imgSrcAlt || item.title}
        />
      )}

      {isVisible && "videoPreview" in item && item.videoPreview && (
        <motion.video
          ref={videoRef}
          key={`${itemId}-video`}
          initial={{ opacity: 0 }}
          animate={{ opacity: isVideoHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 h-full w-full rounded-lg object-cover shadow-lg"
          src={item.videoPreview}
          muted
          loop
          playsInline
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
            <FaPlay className="size-4" />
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