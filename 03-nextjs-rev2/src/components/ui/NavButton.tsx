import { Button } from "@/components/ui/button";
import { FaExternalLinkSquareAlt } from "react-icons/fa";

export const NavButton = ({children, color, onClick}: {children: React.ReactNode; color: string; onClick?: () => void}) => {
  const colorClasses = {
    'amber': 'hover:border-amber-500 hover:text-amber-400 group-hover:text-amber-500',
    'sky': 'hover:border-sky-500 hover:text-sky-400 group-hover:text-sky-500',
    'emerald': 'hover:border-emerald-500 hover:text-emerald-400 group-hover:text-emerald-500',
  }[color] || '';

  return (
    <Button
      className={`text-sm group mt-2 transition-all duration-300 hover:cursor-pointer active:scale-95 ${colorClasses}`}
      onClick={onClick}
    >
      {children}
      <FaExternalLinkSquareAlt className="transition-all duration-300" />
    </Button>
  );
};