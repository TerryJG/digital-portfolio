"use client";
import { ReactNode } from "react";

type NavBarProps = {
  title: string;
  icons?: ReactNode[];
  borderColor?: string;
  textColor?: string;
  children?: ReactNode;
};

export function NavBar({ title, icons = [], borderColor = "#f59e0b", textColor = "#ffffff", children }: NavBarProps) {
  return (
    <nav
      className="flex-center h-fit w-full flex-col gap-3 border-b-4 bg-neutral-900/90 pt-4 pb-2 transition-colors duration-300"
      style={{
        borderBottomColor: borderColor,
        color: textColor,
      }}
    >
      <h1 className="flex-center text-3xl font-bold uppercase md:text-4xl">
        {icons.length > 0 && (
          <span className="flex gap-1 text-2xl md:text-xl">
            {icons.map((icon, index) => (
              <span key={index}>{icon}</span>
            ))}
          </span>
        )}
        {title}
      </h1>

      {children && <div className="flex w-full flex-col items-center gap-2 px-4">{children}</div>}
    </nav>
  );
}
