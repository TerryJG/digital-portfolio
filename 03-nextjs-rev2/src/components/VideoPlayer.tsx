"use client";
import { useState, useEffect } from "react";
import { VideoMediaItemTypes } from "@/types";
import { useAtom } from "jotai";
import { loaderTextAtom, loaderVisibleAtom } from "@/components/ui";
import { useVideoList } from "@/hooks/useVideoList";
import { ErrorBoundary } from "react-error-boundary";
import { FaExclamationTriangle } from "react-icons/fa";

const VideoPlayerErrorBoundary = () => {
  return (
    <div className="fixed inset-0 z-0 opacity-10">
      <div className="flex h-full w-full items-center justify-center">
        <div className="text-center text-neutral-400">
          <p>Video background unavailable</p>
        </div>
      </div>
    </div>
  );
};

function VideoPlayerContent({ className }: { className?: string }) {
  const [videos, setVideos] = useState<string[]>([]);
  const [, setLoaderVisible] = useAtom(loaderVisibleAtom);
  const [, setLoaderText] = useAtom(loaderTextAtom);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchVideos() {
      try {
        setLoaderVisible(true);
        setLoaderText("Loading videos...");

        const response = await fetch("/api/videos/featured");
        const data = await response.json();

        if (data.isStatusOK) {
          const videoUrls = data.contentData.map((item: VideoMediaItemTypes) => item.videoPreview).filter((url: string) => url);
          setVideos(videoUrls);
        } else {
          setError(data.message || "Failed to fetch videos");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoaderVisible(false);
      }
    }

    fetchVideos();
  }, [setLoaderVisible, setLoaderText]);

  const { currentVideo, isTransitioning, videoRef } = useVideoList(videos, 10000);

  if (error) {
    return (
      <section className="fixed inset-0 -z-1 flex h-screen w-screen items-center justify-center">
        <span className="absolute bottom-5 left-5 flex items-center gap-1 text-red-500">
          <FaExclamationTriangle />
          <p className="">Error fetching videos {error}</p>
        </span>
      </section>
    );
  }

  // Show loading/empty state
  if (videos.length === 0) {
    return null;
  }

  return (
    <section className={`${className} fixed inset-0 -z-1 h-screen w-screen overflow-hidden bg-black`}>
      <video
        ref={videoRef}
        src={currentVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className={`h-full w-full object-cover transition-opacity duration-500 ${isTransitioning ? "opacity-0" : "opacity-100"}`}
      />
    </section>
  );
}

export function VideoPlayer({ className }: { className?: string }) {
  return (
    <ErrorBoundary FallbackComponent={VideoPlayerErrorBoundary}>
      <VideoPlayerContent className={className} />
    </ErrorBoundary>
  );
}
