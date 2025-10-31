import { useState, useEffect } from "react";
import { useDeviceInfo } from "@/hooks/useDeviceInfo";
import { ProjectItem } from "@/types";
import { ImageItem } from "./_items/item.image";
import { VideoItem } from "./_items/item.video";
import { ProgrammingItem } from "./_items/item.programming";
import { PreviewDrawer } from "./_items/item.preview.drawer";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui";
import { FaXmark } from "react-icons/fa6";

export function ItemPreview({ item, isOpen, onClose }: { item: ProjectItem | null; isOpen: boolean; onClose: () => void }) {
  const { isMobileDevice, isLandscape, isPortrait } = useDeviceInfo();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const isProgrammingWeb: boolean = !!(item && item.contentType === "programming" && ["website", "web application", "web app"].includes(item.itemType.toLowerCase()));

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else if (isOpen) {
          onClose();
        }
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
      if (isMobileDevice) document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleEscape);
      if (isMobileDevice) document.body.style.overflow = "";
    };
  }, [isOpen, isFullscreen, onClose, isMobileDevice]);

  
  useEffect(() => {
    if (!isOpen) {
      setIsFullscreen(false); // Reset fullscreen when preview closes
    }
  }, [isOpen]);

  const handleOverlayClick = () => {
    if (!isProgrammingWeb && !isFullscreen) onClose();
  };
  
  if (!item) return null;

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
            />

            {/* Desktop Layout */}
            {(!isMobileDevice || (isMobileDevice && isLandscape)) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-30 flex items-center w-[70%] justify-start pointer-events-auto">
                <div className="p-10 w-full h-full flex items-center justify-center" onClick={handleOverlayClick}>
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
                  {item.contentType === "image" && <ImageItem item={item} itemId={item._id} isVisible={true} onImageLoad={() => {}} index={0} mode="preview" />}
                  {item.contentType === "programming" && <ProgrammingItem item={item} itemId={item._id} isVisible={true} onImageLoad={() => {}} index={0} mode="preview" />}
                </div>
              </motion.div>
            )}

            {/* Mobile Layout */}
            {isMobileDevice && isPortrait && !isFullscreen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed top-0 left-0 right-0 z-30 flex items-center justify-center h-[70%] pointer-events-auto">
                <div className="p-4 w-full h-full flex items-center justify-center overflow-hidden" onClick={handleOverlayClick}>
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
                  {item.contentType === "image" && <ImageItem item={item} itemId={item._id} isVisible={true} onImageLoad={() => {}} index={0} mode="preview" />}
                  {item.contentType === "programming" && <ProgrammingItem item={item} itemId={item._id} isVisible={true} onImageLoad={() => {}} index={0} mode="preview" />}
                </div>
              </motion.div>
            )}

            {/* Fullscreen iframe overlay for mobile view */}
            {isMobileDevice && isFullscreen && isProgrammingWeb && "href" in item && item.href && (
              <motion.div initial={{ opacity: 1 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 bg-black flex flex-col" onClick={(e) => e.stopPropagation()}>
                
                {/* Close button bar */}
                <div className="shrink-0 p-2 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between">
                  <div className="text-white flex-1 flex flex-col">
                    <h3 className="text-sm font-medium truncate ">{item.title}</h3>
                    <a href={item.href} target="_blank" className="text-xs truncate link-underline">
                      {item.href}
                    </a>
                  </div>
                  <Button
                    onClick={() => {
                      setIsFullscreen(false);
                    }}
                    variant="outline"
                    className="ml-2 hover:bg-red-500 text-red-400 hover:text-red-300 border-red-400/30 flex items-center gap-2">
                    <FaXmark className="size-4" />
                    Exit
                  </Button>
                </div>
                
                {/* Fullscreen iframe */}
                <div className="flex-1 w-full bg-white">
                  <iframe src={item.href} className="h-full w-full" title={item.title} sandbox="allow-scripts allow-same-origin allow-forms" />
                </div>
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>
      
      {/* Drawer */}
      {!isFullscreen && (
        <PreviewDrawer
          item={item}
          isOpen={isOpen}
          onClose={onClose}
          isProgrammingWeb={isProgrammingWeb}
          onFullscreenRequest={() => {
            setIsFullscreen(true);
          }}
        />
      )}
    </>
  );
}
