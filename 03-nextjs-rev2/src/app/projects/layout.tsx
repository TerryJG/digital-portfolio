"use client";
import { useAtomValue } from "jotai";
import { activeCategoryDataAtom } from "./atoms";
import { BackgroundGradient } from "@/components/BackgroundGradient";
import { ProjectGalleryNavBar } from "./_components/projectGallery.navbar";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  const activeCategoryData = useAtomValue(activeCategoryDataAtom);

  return (
    <section className="relative flex h-screen w-screen flex-col overflow-hidden">
      <BackgroundGradient accentColor={activeCategoryData?.accentColor} />
      <ProjectGalleryNavBar />
      {children}
    </section>
  );
}
