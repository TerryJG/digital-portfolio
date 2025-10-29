"use client"
import { useState, useEffect } from "react";

///// TYPE DEFINITIONS /////

type DeviceType = "mobile" | "tablet" | "desktop";
export type Platform = "ios" | "android" | "windows" | "macos" | "linux" | "web";
export type OS = "ios" | "android" | "windows" | "macos" | "linux" | "undetermined";

export type DeviceInfo = {
  type: DeviceType;
  isMobile: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isWeb: boolean;
  isMobileWeb: boolean;
  hasTouchscreen: boolean;
  width: number;
  isStandalone: boolean;
  platform: Platform;
  os: OS;
};

///// INTERNAL HELPERS /////

const getDeviceTypeFromWidth = (width: number): DeviceType => {
  if (width < 768) return "mobile";
  if (width < 1440) return "tablet";
  return "desktop";
};

const detectOS = (): OS => {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return "undetermined";
  }

  const userAgent = navigator.userAgent.toLowerCase();
  const platform = (navigator.platform || "").toLowerCase();

  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  if (/android/i.test(userAgent)) return "android";
  if (/win/i.test(platform)) return "windows";
  if (/mac/i.test(platform) && !/iphone|ipad|ipod/i.test(userAgent)) return "macos";
  if (/linux/i.test(platform)) return "linux";

  return "undetermined";
};

const getDeviceInfo = (): DeviceInfo => {
  if (typeof window === "undefined") {
    return {
      type: "desktop",
      isMobile: false,
      isIOS: false,
      isAndroid: false,
      isWeb: true,
      isMobileWeb: false,
      hasTouchscreen: false,
      width: 0,
      isStandalone: false,
      platform: "web",
      os: "undetermined",
    };
  }

  const deviceType = getDeviceTypeFromWidth(window.innerWidth);
  const userAgent = navigator.userAgent.toLowerCase();
  const isMobileWeb = /iphone|ipad|ipod|android|webos|windows phone/i.test(userAgent);
  const isAndroid = /android/i.test(userAgent);
  const isIOS = /iphone|ipad|ipod/i.test(userAgent);
  
  const isMobile = isAndroid || isIOS || deviceType === "tablet";
  const isWeb = !isMobile || isMobileWeb;
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as any).standalone ||
    document.referrer.includes("android-app://");
  const os = detectOS();

  return {
    type: deviceType,
    isMobile,
    isIOS,
    isAndroid,
    isWeb,
    isMobileWeb,
    hasTouchscreen: "ontouchstart" in window || navigator.maxTouchPoints > 0,
    width: window.innerWidth,
    isStandalone,
    platform: isIOS ? "ios" : isAndroid ? "android" : "web",
    os,
  };
};

///// REACTIVE HOOK /////

/**
 * React hook that returns reactive device information.
 * It updates automatically when viewport size or display mode changes.
 *
 * @example
 * const device = useDeviceInfo();
 * console.log(device.type); // "mobile" | "tablet" | "desktop"
 */
export const useDeviceInfo = (): DeviceInfo => {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>(() => getDeviceInfo());

  useEffect(() => {
    const update = () => setDeviceInfo(getDeviceInfo());

    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);

    // Watch for PWA display mode changes
    const mediaQuery = window.matchMedia("(display-mode: standalone)");
    mediaQuery.addEventListener("change", update);

    update();

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
      mediaQuery.removeEventListener("change", update);
    };
  }, []);

  return deviceInfo;
};
