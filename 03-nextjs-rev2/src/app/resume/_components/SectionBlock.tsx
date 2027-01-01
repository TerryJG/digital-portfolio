import { ReactNode } from "react";

interface SectionBlockProps {
  title?: string;
  children: ReactNode;
  id?: string;
  className?: string;
}

export const SectionBlock = ({ title, children, id, className = "" }: SectionBlockProps) => {
  return (
    <section id={id} className="section-block flex min-h-screen w-full items-center">
      <div className={`text-left text-neutral-700 ${className}`}>
        {title && <h2 className="mb-6 text-4xl font-bold">{title}</h2>}
        {children}
      </div>
    </section>
  );
};
