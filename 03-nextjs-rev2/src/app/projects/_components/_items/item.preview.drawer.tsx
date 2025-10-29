import { motion, useMotionValue } from "motion/react";
import Image from "next/image";
import { ProjectItem } from "@/types";
import { getIconSrc, getIconDisplayName } from "@/assets";
import { FaCode, FaGlobe, FaCircleInfo } from "react-icons/fa6";
import { Drawer } from "vaul";
import { DialogTitle } from "@/components/ui/dialog";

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
  const subType = ("itemType" in item ? item.itemType : "") || ("subType" in item ? String(item.subType) : "");
  
  return (
    <div className="flex flex-wrap gap-2">
      <span className="inline-flex items-center gap-2 bg-neutral-800 px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm capitalize">
        {item.contentType === "programming" && <FaCode className="size-3 md:size-4" />}
        {item.contentType}
      </span>
      
      {subType && (
        <span className="inline-flex items-center gap-2 bg-neutral-800 px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm capitalize">
          <FaGlobe className="size-3 md:size-4" />
          {subType}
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

function DrawerLink({ item }: { item: ProjectItem }) {
  if (!("href" in item) || !item.href) return null;
  
  return (
    <div>
      <h3 className="text-xs md:text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wide">Link</h3>
      <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline break-all text-xs md:text-sm">
        {item.href}
      </a>
    </div>
  );
}

export function PreviewDrawer({ 
  item, 
  isOpen, 
  onClose, 
  isProgrammingWeb,
  isMobile
}: {
  item: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
  isProgrammingWeb?: boolean;
  isMobile?: boolean;
}) {
  const y = useMotionValue(0);
  if (!item) return null;
  
  return (
    <Drawer.Root 
      open={isOpen} 
      onOpenChange={onClose} 
      direction={isMobile ? "bottom" : "right"} 
      modal={true}
    >
      <Drawer.Portal>
      <Drawer.Content 
        className={`
          fixed bg-neutral-900 text-white border-neutral-800 z-50
          ${isMobile 
            ? "bottom-0 left-0 right-0 rounded-t-2xl border-t" 
            : "right-0 top-0 bottom-0 h-screen max-w-[30vw] rounded-none border-l"
          }
        `}
      >
        <DialogTitle className="hidden">Project Item Drawer</DialogTitle>
        
        <div className={`h-full flex-center overflow-y-auto ${isMobile ? 'px-4 pb-6' : 'p-6'}`}>
          <motion.div 
            initial={{ opacity: 0, [isMobile ? 'y' : 'x']: 20 }} 
            animate={{ opacity: 1, [isMobile ? 'y' : 'x']: 0 }} 
            transition={{ delay: 0.1 }} 
            className="space-y-3 md:space-y-4"
          >
            {/* Mobile: Drag Handle */}
            {isMobile && (
              <div className="pt-3 pb-2">
                <Drawer.Handle className="" />
              </div>
            )}
            
            <DrawerTitle item={item} />
            <DrawerDescription item={item} />
            <DrawerContentType item={item} />
            <DrawerTools item={item} />
            <DrawerLink item={item} />
            
            {isProgrammingWeb && (
              <div className="flex items-start gap-2 bg-blue-900/30 border border-blue-700/50 rounded-lg p-3 mt-4">
                <FaCircleInfo className="size-4 md:size-5 text-blue-400 shrink-0 mt-0.5" />
                <p className="text-xs md:text-sm text-blue-200">
                  To close this preview, press <kbd className="px-1.5 py-0.5 bg-neutral-800 rounded text-xs">Esc</kbd> or {isMobile ? 'swipe down' : 'drag this drawer to the right'}.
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