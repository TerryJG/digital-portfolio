import Image from "next/image";
import { featuredIcons } from "@/assets";

export const Icon = ({ icon, alt, className, twSize }: { icon: keyof typeof featuredIcons; alt?: string; className?: string; twSize?: string }) => (
  <Image src={featuredIcons[icon]} alt={alt || icon} draggable={false} className={`${className} ${twSize || "h-4 w-4 md:h-5 md:w-5"} inline align-middle`} />
);
