import { motion } from "motion/react";
import Image from "next/image";
import { ProjectItem } from "@/types";
import { getIconSrc, getIconDisplayName } from "@/assets";
import { FaPlay, FaImage, FaCode, FaGlobe, FaCircleInfo, FaExpand, FaXmark, FaLink, FaGithub } from "react-icons/fa6";
import { Drawer } from "vaul";
import { DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui";
import { useDeviceInfo } from "@/hooks/useDeviceInfo";

function DrawerTitle({ item }: { item: ProjectItem }) {
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold">{item.title}</h2>
    </div>
  );
}

function DrawerDescription({ item }: { item: ProjectItem }) {
  if (!item.description) return null;
  return (
    <div>
      <p className="text-neutral-300 leading-relaxed text-sm md:text-base">{item.description}</p>
    </div>
  );
}

function DrawerContentType({ item }: { item: ProjectItem }) {
  const itemType = item.itemType;

  const isProgrammingWeb =
    item.contentType === "programming" &&
    itemType &&
    (itemType.toLowerCase() === "website" || itemType.toLowerCase() === "web application" || itemType.toLowerCase() === "web app");

  return (
    <div className="flex flex-wrap gap-2">
      <span className="inline-flex items-center gap-2 bg-neutral-800 px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm capitalize">
        {item.contentType === "video" && <FaPlay className="size-3 md:size-4" />}
        {item.contentType === "image" && <FaImage className="size-3 md:size-4" />}
        {item.contentType === "programming" && <FaCode className="size-3 md:size-4" />}
        {item.contentType}
      </span>
      {itemType && (
        <span className="inline-flex items-center gap-2 bg-neutral-800 px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm capitalize">
          {isProgrammingWeb && <FaGlobe className="size-3 md:size-4" />}
          {itemType}
        </span>
      )}
    </div>
  );
}

function DrawerTools({ item }: { item: ProjectItem }) {
  if (!item.icons || item.icons.length === 0) return null;
  return (
    <div>
      <h3 className="text-xs md:text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wide">Tools</h3>
      <div className="flex gap-2 flex-wrap">
        {item.icons.map((icon, index) => {
          const iconSrc = getIconSrc(icon);
          const displayName = getIconDisplayName(icon);
          return iconSrc ? (
            <div key={index} className="flex items-center gap-2 bg-neutral-800 px-3 md:px-4 py-1.5 md:py-2 rounded-lg">
              <Image src={iconSrc} alt={icon} width={16} height={16} className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-xs md:text-sm">{displayName}</span>
            </div>
          ) : null;
        })}
      </div>
    </div>
  );
}

function DrawerExternalLinks({ item }: { item: ProjectItem }) {
  if (!("href" in item)) return null;

  const hasHref = item.href && item.href.trim() !== "";
  const hasRepoHref = item.repoHref && item.repoHref.trim() !== "";

  if (!hasHref && !hasRepoHref) return null;

  const linkLabel = hasHref && hasRepoHref ? "Links" : "Link";

  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-xs md:text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wide">{linkLabel}</h3>
      {hasHref && (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 flex items-center gap-1 underline break-all text-xs md:text-sm">
          <FaLink className="text-neutral-400" />
          {item.href}
        </a>
      )}
      {hasRepoHref && (
        <a
          href={item.repoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 flex items-center gap-1 underline break-all text-xs md:text-sm">
          <FaGithub className="text-neutral-400" />
          {item.repoHref}
        </a>
      )}
    </div>
  );
}

export function PreviewDrawer({
  item,
  isOpen,
  onClose,
  isProgrammingWeb,
  onFullscreenRequest,
}: {
  item: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
  isProgrammingWeb?: boolean;
  onFullscreenRequest?: () => void;
}) {
  const { isMobileDevice, isPortrait, isLandscape } = useDeviceInfo();

  const drawerDirection = isMobileDevice && isPortrait ? "bottom" : "right";
  const isMobilePortrait = isMobileDevice && isPortrait;
  const isMobileLandscape = isMobileDevice && isLandscape;

  if (!item) return null;

  return (
    <Drawer.Root open={isOpen} onOpenChange={onClose} direction={drawerDirection} modal={false} dismissible={!isMobileDevice}>
      <Drawer.Portal>
        <Drawer.Content
          className={`
            fixed bg-neutral-900 text-white border-neutral-800 z-50 flex flex-col
            ${isMobilePortrait ? "bottom-0 left-0 right-0 rounded-t-2xl border-t h-[30%]" : "right-0 top-0 bottom-0 h-screen w-[30%] rounded-none border-l"}
          `}>
            
          {/* Hidden to satisfy Vaul's accessibility warning */}
          <DialogTitle className="hidden">Project Item Drawer</DialogTitle>
          <Drawer.Description className="hidden">{item.description || `Details for ${item.title}`}</Drawer.Description>

          {/* Close button for mobile */}
          {isMobileDevice && (
            <div className={`${isMobilePortrait && "pb-2"} shrink-0 px-4 pt-3 border-b border-neutral-800/50`}>
              <Button
                variant="outline"
                onClick={onClose}
                className="w-full hover:bg-red-500 text-red-400 hover:text-red-300 border-red-400/30 flex items-center justify-center gap-2 h-9">
                <FaXmark className="size-4" />
                Close
              </Button>
            </div>
          )}

          <div className={`flex-1 overflow-y-auto ${isMobilePortrait || isMobileLandscape ? "px-4 py-3" : "px-6 py-6 flex flex-col justify-center"}`}>
            <motion.div
              initial={{ opacity: 0, [isMobilePortrait ? "y" : "x"]: 20 }}
              animate={{ opacity: 1, [isMobilePortrait ? "y" : "x"]: 0 }}
              transition={{ delay: 0.1 }}
              className={isMobilePortrait ? "space-y-3" : "space-y-4"}>
              <DrawerTitle item={item} />
              <DrawerDescription item={item} />

              {/* Fullscreen tooltip */}
              {isProgrammingWeb && isMobileDevice && (
                <div className={`flex flex-col items-stretch gap-2 bg-blue-900/30 border border-blue-700/50 rounded-lg ${isMobilePortrait ? "p-2.5" : "p-3"}`}>
                  <div className="flex items-start gap-2">
                    <FaCircleInfo className={`text-blue-400 shrink-0 mt-0.5 ${isMobilePortrait ? "size-4" : "size-5"}`} />
                    <p className={`text-blue-200 ${isMobilePortrait ? "text-xs" : "text-sm"}`}>
                      The web preview might be too small for your screen. Tap the button below to view it in fullscreen.
                    </p>
                  </div>
                  <Button onClick={onFullscreenRequest} className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2">
                    <FaExpand className="size-4" />
                    View Fullscreen
                  </Button>
                </div>
              )}
              <DrawerContentType item={item} />
              <DrawerTools item={item} />
              <DrawerExternalLinks item={item} />

              {/* Tooltip to close programming web items */}
              {isProgrammingWeb && !isMobileDevice && (
                <div className={`flex items-start gap-2 bg-blue-900/30 border border-blue-700/50 rounded-lg p-3`}>
                  <FaCircleInfo className={`text-blue-400 shrink-0 mt-0.5 ${isMobilePortrait ? "size-4" : "size-5"}`} />
                  <p className={`text-blue-200 text-sm`}>
                    To close this preview, press <kbd className="px-1.5 py-0.5 bg-neutral-800 rounded text-xs">Esc</kbd>, or drag this panel to the right.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
