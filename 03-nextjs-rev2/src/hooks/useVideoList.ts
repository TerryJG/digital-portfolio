"use client";
import { useState, useRef, useEffect } from "react";

export function useVideoList(videos: string[], duration = 5000) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);


  useEffect(() => {
    if (videos.length === 0) return;

    const timer = setInterval(() => {
      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % videos.length);
      }, 500);
    }, duration);

    return () => clearInterval(timer);
  }, [videos.length, duration]);

  
  useEffect(() => { // Wait for video to load before fading back in
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => {
      setIsTransitioning(false);
    };

    video.addEventListener("canplay", handleCanPlay);

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
    };
  }, [currentIndex]);

  const currentVideo = videos[currentIndex];

  
  return {
    currentVideo,
    isTransitioning,
    videoRef,
    currentIndex,
  };
}
