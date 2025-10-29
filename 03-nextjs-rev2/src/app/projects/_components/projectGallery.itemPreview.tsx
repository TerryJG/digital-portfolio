import { motion, AnimatePresence, PanInfo, useMotionValue, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { ProjectItem } from "@/types";
import { PreviewDrawer } from "./_items/item.preview.drawer";
import { VideoItem } from "./_items/item.video";
import { ImageItem } from "./_items/item.image";
import { ProgrammingItem } from "./_items/item.programming";
import { useDeviceInfo } from "@/hooks/useDeviceInfo";

type ItemPreviewProps = {
  item: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
};

export function ItemPreview({ item, isOpen, onClose }: ItemPreviewProps) {
  const { isMobile } = useDeviceInfo();

  const isProgrammingWeb: boolean = !!(
    item &&
    item.contentType === "programming" &&
    ["website", "web application", "web app"].includes(item.itemType.toLowerCase())
  );

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
      if (isMobile) document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
      if (isMobile) document.body.style.overflow = "";
    };
  }, [isOpen, onClose, isMobile]);

  if (!item) return null;

  const handleOverlayClick = () => {
    if (!isProgrammingWeb) onClose();
  };

  const handleMediaClick = (e: React.MouseEvent) => {
    if (!isProgrammingWeb) onClose();
    e.stopPropagation();
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-30 bg-black/80 backdrop-blur-sm"
              onClick={handleOverlayClick}
            />

            {/* Desktop Layout */}
            {!isMobile && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-30 flex items-center max-w-[70vw] justify-start pointer-events-auto" onClick={handleMediaClick}>
                <div className="p-10 w-full h-full flex items-center justify-center">
                  {item.contentType === "video" && (
                    <VideoItem
                      item={item}
                      itemId={item._id}
                      isVisible={true}
                      onImageLoad={() => {}}
                      isVideoHovered={false}
                      onMouseEnter={() => {}}
                      onMouseLeave={() => {}}
                      index={0}
                      mode="preview"
                    />
                  )}
                  {item.contentType === "image" && (
                    <ImageItem item={item} itemId={item._id} isVisible={true} onImageLoad={() => {}} index={0} mode="preview" />
                  )}
                  {item.contentType === "programming" && (
                    <ProgrammingItem item={item} itemId={item._id} isVisible={true} onImageLoad={() => {}} index={0} mode="preview" />
                  )}
                </div>
              </motion.div>
            )}

            {/* Mobile Layout */}
            {isMobile && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-30 flex items-center max-h-[80svh] xl:max-h-[70vh] justify-center pointer-events-auto" onClick={handleMediaClick}>
                {/* Media Section - Takes remaining space */}
                <div className="p-8 w-full h-full flex items-center justify-center">
                    {item.contentType === "video" && (
                      <VideoItem
                        item={item}
                        itemId={item._id}
                        isVisible={true}
                        onImageLoad={() => {}}
                        isVideoHovered={false}
                        onMouseEnter={() => {}}
                        onMouseLeave={() => {}}
                        index={0}
                        mode="preview"
                      />
                    )}
                    {item.contentType === "image" && (
                      <ImageItem item={item} itemId={item._id} isVisible={true} onImageLoad={() => {}} index={0} mode="preview" />
                    )}
                    {item.contentType === "programming" && (
                      <ProgrammingItem item={item} itemId={item._id} isVisible={true} onImageLoad={() => {}} index={0} mode="preview" />
                    )}
                  </div>
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>

      {/* Drawer */}
      <PreviewDrawer
        key={isMobile ? "mobile" : "desktop"} // force re-render on mobile/desktop change
        item={item}
        isOpen={isOpen}
        onClose={onClose}
        isProgrammingWeb={isProgrammingWeb}
        isMobile={isMobile}
      />
    </>
  );
}