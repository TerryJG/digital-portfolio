"use client";
import { motion, AnimatePresence } from "motion/react";
import { useAtom, useSetAtom } from "jotai";
import { loaderVisibleAtom, loaderTextAtom } from "@/components/ui/Loader";
import { pageTransitionVisibleAtom, pageTransitionTextAtom, pageTransitionIconsAtom, pageTransitionLineColorAtom } from "@/hooks/usePageTransition";
import { useEffect, useState, useRef } from "react";

/**
```tsx
  // Tutorial - Using the custom hook with Jotai
  import { usePageTransition } from '@/hooks/usePageTransition';

  const transition = usePageTransition();

  // Show transition
  transition.show('Loading Projects...');

  // Set custom line color
  transition.setLineColor('bg-sky-400');

  // Set icons
  transition.setIcons(<><FaPlay /><FaCode /></>);

  // Hide transition when content is ready
  transition.hide();

  // Update text while visible
  transition.setText('Almost ready...');

  // OR use as standalone component with props (ignoreJotai)
  <PageTransitionOverlay 
    ignoreJotai
    isVisible={true}
    text="Custom Text"
    icons={<FaPlay />}
    lineColor="bg-blue-500"
    className="custom-class"
  />
```*/
export function PageTransitionOverlay({
  isVisible: propIsVisible,
  text: propText,
  icons: propIcons,
  lineColor: propLineColor,
  ignoreJotai,
  className,
  iconsClassName,
}: {
  isVisible?: boolean;
  text?: string;
  icons?: React.ReactNode;
  lineColor?: string;
  className?: string;
  iconsClassName?: string;
  /** This will ignore Jotai state and use props instead. Use Tailwind or props to control visibility state. */
  ignoreJotai?: boolean;
}) {
  const [globalIsVisible] = useAtom(pageTransitionVisibleAtom);
  const [globalText] = useAtom(pageTransitionTextAtom);
  const [globalIcons] = useAtom(pageTransitionIconsAtom);
  const [globalLineColor] = useAtom(pageTransitionLineColorAtom);

  const setLoaderVisible = useSetAtom(loaderVisibleAtom);
  const setLoaderText = useSetAtom(loaderTextAtom);

  const [internalVisible, setInternalVisible] = useState(false);
  const showTimeRef = useRef<number>(0);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isVisible = ignoreJotai ? propIsVisible : globalIsVisible;
  const text = ignoreJotai ? propText || "Loading" : globalText;
  const icons = ignoreJotai ? propIcons : globalIcons;
  const lineColor = ignoreJotai ? propLineColor || "bg-amber-400" : globalLineColor;

  // Handle visibility with minimum display time
  useEffect(() => {
    if (isVisible) {
      // Show immediately
      showTimeRef.current = Date.now();
      setInternalVisible(true);
      setLoaderVisible(true);
      setLoaderText(`Loading ${text}...`);

      // Clear any pending hide timeout
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    } else {
      // Calculate how long it's been visible
      const elapsedTime = Date.now() - showTimeRef.current;
      const remainingTime = Math.max(0, 1000 - elapsedTime);

      // Wait for remaining time before hiding
      hideTimeoutRef.current = setTimeout(() => {
        setInternalVisible(false);
        setLoaderVisible(false);
      }, remainingTime);
    }

    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, [isVisible, text, setLoaderVisible, setLoaderText]);

  return (
    <AnimatePresence>
      {internalVisible && (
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
          className={`${className} flex-center fixed inset-0 z-100 h-screen w-screen justify-center gap-2 overflow-hidden bg-neutral-900 text-4xl text-slate-100 select-none`}
        >
          <span className={`${iconsClassName} flex gap-1`}>{icons}</span>
          <div>
            <p className="font-bold uppercase">{text}</p>
            <hr className={`${lineColor} h-1 border-none`} />
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
