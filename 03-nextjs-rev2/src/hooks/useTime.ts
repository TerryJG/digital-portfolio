"use client";
import { useState, useEffect } from "react";
import dayjs from "dayjs";

export function useTime() {
  const [time, setTime] = useState(dayjs());
  const [isColonDimmed, setIsColonDimmed] = useState(false);
  const [is24Hour, setIs24Hour] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(dayjs());
      setIsColonDimmed((prev) => !prev);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleFormat = () => {
    setIs24Hour(!is24Hour);
  };

  return { time, isColonDimmed, is24Hour, toggleFormat };
}
