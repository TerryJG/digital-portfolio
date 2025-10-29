import Image from "next/image";
import { featuredIcons } from "@/assets";

export const Icon = ({ icon, alt, className, twSize }: { icon: keyof typeof featuredIcons; alt?: string; className?: string; twSize?: string }) => (
  <Image src={featuredIcons[icon]} alt={alt || icon} draggable={false} className={`${className} ${twSize || "md:w-5 md:h-5 w-4 h-4"} inline align-middle`} />
);