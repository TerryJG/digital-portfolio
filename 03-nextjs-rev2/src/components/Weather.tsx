"use client";
import { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { loaderVisibleAtom, loaderTextAtom } from "@/components/ui/Loader";
import { useWeather } from "@/hooks/useWeather";
import { TiWeatherCloudy, TiWeatherSunny, TiWeatherShower, TiWeatherStormy, TiWeatherSnow, TiWeatherWindyCloudy, TiWeatherPartlySunny } from "react-icons/ti";

export function Weather() {
  const [, setLoaderVisible] = useAtom(loaderVisibleAtom);
  const [, setLoaderText] = useAtom(loaderTextAtom);
  const { weather, loading, error } = useWeather();
  const [isTempCelsius, setIsTempCelsius] = useState(true);

  useEffect(() => {
    if (loading) {
      setLoaderText("Loading weather data...");
      setLoaderVisible(true);
    } else {
      setLoaderVisible(false);
    }
  }, [loading, setLoaderVisible, setLoaderText]);

  const toggleTemp = () => {
    setIsTempCelsius(!isTempCelsius);
  };

  const getWeatherIcon = () => {
    if (!weather) return <TiWeatherCloudy className="size-3" />;

    const condition = weather.current.condition.text.toLowerCase();

    if (condition.includes("sunny") || condition.includes("clear")) {
      return <TiWeatherSunny className="size-3 align-middle" />;
    } else if (condition.includes("partly cloudy") || condition.includes("partly sunny")) {
      return <TiWeatherPartlySunny className="size-3 align-middle" />;
    } else if (condition.includes("rain") || condition.includes("drizzle")) {
      return <TiWeatherShower className="size-3" />;
    } else if (condition.includes("storm") || condition.includes("thunder")) {
      return <TiWeatherStormy className="size-3 align-middle" />;
    } else if (condition.includes("snow") || condition.includes("sleet")) {
      return <TiWeatherSnow className="size-3 align-middle" />;
    } else if (condition.includes("wind")) {
      return <TiWeatherWindyCloudy className="size-3 align-middle" />;
    } else if (condition.includes("cloud") || condition.includes("overcast")) {
      return <TiWeatherCloudy className="size-3 align-middle" />;
    }

    return <TiWeatherCloudy className="size-3 align-middle" />;
  };

  if (loading || error) return null;

  return (
    <button className="flex items-center gap-1 hover:cursor-pointer active:scale-95" onClick={toggleTemp}>
      {getWeatherIcon()}
      <p id="degree">{isTempCelsius ? weather?.current.temp_c : weather?.current.temp_f}</p>
      <p id="kelvin">{isTempCelsius ? "°C" : "°F"}</p>
    </button>
  );
}
