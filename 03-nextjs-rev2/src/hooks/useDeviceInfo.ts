"use client";
import { useState, useEffect } from "react";

///// TYPE DEFINITIONS /////
type DeviceType = "mobile" | "tablet" | "desktop";
export type Platform = "ios" | "android" | "windows" | "macos" | "linux" | "web";
export type OS = "ios" | "android" | "windows" | "macos" | "linux" | "undetermined";

export type DeviceInfo = {
  type: DeviceType;
  os: OS;
  isMobileDevice: boolean;
  platform: Platform;
  isIOS: boolean;
  isAndroid: boolean;
  isWeb: boolean;
  isMobileWeb: boolean;
  hasTouchscreen: boolean;
  width: number;
  height: number;
  isLandscape: boolean;
  isPortrait: boolean;
  isStandalone: boolean;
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
      isIOS: false,
      isAndroid: false,
      isWeb: true,
      isMobileWeb: false,
      hasTouchscreen: false,
      width: 0,
      height: 0,
      isLandscape: false,
      isPortrait: true,
      isStandalone: false,
      platform: "web",
      os: "undetermined",
      isMobileDevice: false,
    };
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const isLandscape = width > height;
  const isPortrait = height >= width;
  const deviceType = getDeviceTypeFromWidth(width);

  const userAgent = navigator.userAgent.toLowerCase();
  const isMobileWeb = /iphone|ipad|ipod|android|webos|windows phone/i.test(userAgent);
  const isAndroid = /android/i.test(userAgent);
  const isIOS = /iphone|ipad|ipod/i.test(userAgent);

  // isMobileDevice: True if the OS is mobile, regardless of screen size/orientation
  const isMobileDevice = isAndroid || isIOS;

  const isWeb = !isMobileDevice || isMobileWeb;

  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || (window.navigator as any).standalone || document.referrer.includes("android-app://");

  const os = detectOS();

  return {
    type: deviceType,
    isIOS,
    isAndroid,
    isWeb,
    isMobileWeb,
    hasTouchscreen: "ontouchstart" in window || navigator.maxTouchPoints > 0,
    width,
    height,
    isLandscape,
    isPortrait,
    isStandalone,
    platform: isIOS ? "ios" : isAndroid ? "android" : "web",
    os,
    isMobileDevice,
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
 * console.log(device.isMobileDevice); // true on phones/tablets regardless of orientation
 * console.log(device.isPortrait); // true when height >= width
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
