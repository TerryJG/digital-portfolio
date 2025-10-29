"use client"
import { FaCross } from "react-icons/fa6";
import { useTime } from "@/hooks/useTime";

export function DayIndicator() {
  const { time } = useTime();
  
  if (time.day() !== 6) {
    return null; // If it's not Saturday, do not show this component
  }

  return (
    <section className="flex items-center gap-1 hover:cursor-pointer active:scale-95">
      <FaCross />
      <p>Sabbath</p>
    </section>
  );
}
