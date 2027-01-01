"use client";
import { motion, AnimatePresence } from "motion/react";
import LandingPage from "@/screens/LandingPage";
import ProjectsGallery from "@/screens/ProjectsGallery";
import { usePageNavigation } from "@/hooks/usePageNavigation";

export default function App() {
  const { currentPage } = usePageNavigation();

  return (
    <main className="h-dvh w-screen overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        {currentPage === "landing" && (
          <motion.div
            key="landing"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="absolute inset-0"
          >
            <LandingPage />
          </motion.div>
        )}
        {currentPage === "projects" && (
          <motion.div
            key="projects"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="absolute inset-0"
          >
            <ProjectsGallery />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
