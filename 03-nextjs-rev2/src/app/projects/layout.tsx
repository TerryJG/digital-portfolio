import { ProjectGalleryBackgroundGradient } from "./_components/projectGallery.backgroundGradient";
import { ProjectGalleryNavBar } from "./_components/projectGallery.navbar";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex h-screen w-screen flex-col overflow-hidden relative">
      <ProjectGalleryBackgroundGradient />
      <ProjectGalleryNavBar />
      {children}
    </section>
  );
}