import { NavBar } from "./NavBar";
import { ProjectGalleryBackgroundGradient } from "./_components/projectGallery.backgroundGradient";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex h-screen w-screen flex-col overflow-hidden relative">
      <ProjectGalleryBackgroundGradient />
      <NavBar />
      {children}
    </section>
  );
}