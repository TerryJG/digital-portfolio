import dayjs from "dayjs";

import { 
  LuClock1, 
  LuClock2, 
  LuClock3, 
  LuClock4, 
  LuClock5, 
  LuClock6, 
  LuClock7, 
  LuClock8, 
  LuClock9, 
  LuClock10, 
  LuClock11, 
  LuClock12 
} from "react-icons/lu";

export function DynamicClockIcon({ time }: { time: dayjs.Dayjs }) {
  const hour = time.hour() % 12 || 12;
  
  const clockIcons = {
    1: LuClock1,
    2: LuClock2,
    3: LuClock3,
    4: LuClock4,
    5: LuClock5,
    6: LuClock6,
    7: LuClock7,
    8: LuClock8,
    9: LuClock9,
    10: LuClock10,
    11: LuClock11,
    12: LuClock12,
  };
  
  const ClockIcon = clockIcons[hour as keyof typeof clockIcons];
  return <ClockIcon className="align-middle" />;
}