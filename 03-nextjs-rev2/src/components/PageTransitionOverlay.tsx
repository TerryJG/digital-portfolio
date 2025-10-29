"use client";
import { motion, AnimatePresence } from "motion/react";
import { useAtom } from "jotai";
import { FaCode, FaImage, FaPlay } from "react-icons/fa6";
import Loader from "@/components/ui/Loader";
import { pageTransitionVisibleAtom, pageTransitionTextAtom, pageTransitionIconsAtom } from "@/hooks/usePageTransition";

/**
```tsx
  // Tutorial - Using the custom hook
  import { usePageTransition } from '@/hooks/usePageTransition';

  const transition = usePageTransition();

  // Show transition
  transition.show('Loading Projects...');

  // Hide transition when content is ready
  transition.hide();

  // Update text while visible
  transition.setText('Almost ready...');
```
 */
export function PageTransitionOverlay({ className, iconsClassName, lineColor }: { className?: string; iconsClassName?: string; lineColor?: string }) {
  const [isVisible] = useAtom(pageTransitionVisibleAtom);
  const [text] = useAtom(pageTransitionTextAtom);
  const [icons] = useAtom(pageTransitionIconsAtom);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 0.6,
            type: "spring",
            damping: 25,
            stiffness: 200,
          }}
          className={`${className} flex-center fixed inset-0 z-200 h-screen w-screen justify-center gap-2 overflow-hidden bg-neutral-900 text-4xl text-slate-100 select-none`}
        >
          <span className={`${iconsClassName} flex gap-1`}>
            {icons}
            <FaPlay />
            <FaImage />
            <FaCode />
          </span>
          <div>
            <p className="font-bold uppercase">Projects {text}</p>
            <hr className={`${lineColor} h-1 border-none bg-amber-400`} />
          </div>
          <Loader ignoreJotai text={`Loading ${text}...`} className="text-xl" />
        </motion.aside>
      )}
    </AnimatePresence>
  );
}