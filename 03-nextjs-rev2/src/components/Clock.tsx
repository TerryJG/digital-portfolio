"use client"
import { DynamicClockIcon } from "@/components/ClockIcon";
import { useTime } from "@/hooks/useTime";

export function Clock() {
  const { time, isColonDimmed, is24Hour, toggleFormat } = useTime();
  
  return (
    <button className="flex hover:cursor-pointer active:scale-95 items-center gap-1" onClick={toggleFormat}>
      <DynamicClockIcon time={time} />
      <div className="flex">
        <p id="hour">{time.format(is24Hour ? 'HH' : 'hh')}</p>
        <p id="colon" className={`${isColonDimmed ? "opacity-50" : "opacity-100"}`}>:</p>
        <p id="minute">{time.format('mm')}</p>
        {!is24Hour && <p className="ml-1">{time.format('A')}</p>}
      </div>
    </button>
  );
}