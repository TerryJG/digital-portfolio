"use client";
import { AnimatePresence, motion } from "motion/react";
import { atom, useAtom } from "jotai";

export const loaderVisibleAtom = atom(false);
export const loaderTextAtom = atom<string | React.ReactNode>("Loading...");

export default function Loader({
  className,
  spinnerClassName,
  spinnerStyles,
  textClassName,
  text,
  children,
  ignoreJotai,
}: {
  className?: string;
  spinnerClassName?: string;
  spinnerStyles?: React.CSSProperties;
  textClassName?: string;
  text?: string | React.ReactNode;
  children?: React.ReactNode;
  /** This will ignore Jotai state and will always be mounted and visible. Use Tailwind to control visibility state. */
  ignoreJotai?: boolean;
}) {
  const [globalIsVisible] = useAtom(loaderVisibleAtom);
  const [globalLoaderText] = useAtom(loaderTextAtom);

  const isVisible = ignoreJotai ? true : globalIsVisible;
  const displayText = text || (ignoreJotai ? "Loading..." : globalLoaderText);

  return (
    <AnimatePresence>
      <motion.aside className="absolute bottom-5 left-5 z-999 select-none">
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={`${className} flex items-center gap-2 rounded-md bg-neutral-900/50 p-2 backdrop-blur-md`}
          >
            <div
              style={{
                ...spinnerStyles,
                animationDuration: `0.4s`,
              }}
              className={`${spinnerClassName} ${!spinnerClassName && !spinnerStyles ? "border-neutral-400" : ""} h-6 w-6 animate-spin rounded-full border-b-2`}
            ></div>
            <p className={`${textClassName ? textClassName : "text-neutral-500"} text-center italic`}>{displayText}</p>
            {children}
          </motion.div>
        )}
      </motion.aside>
    </AnimatePresence>
  );
}
