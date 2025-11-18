"use client";
import { useState, useEffect } from "react";
import { Icon } from "@/components/ui";
import { SectionBlock } from "@/app/resume/_components";
import { ProjectGalleryCard } from "@/app/projects/_components/projectGallery.card";

export const CreativeSoftware = () => {
  const [totalCount, setTotalCount] = useState<number>(0);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const endpoint = `/api/items/featured`;
        const response = await fetch(endpoint);
        const data = await response.json();

        if (data.isStatusOK) {
          // Get total count of images and videos
          const imageVideoCount = data.imagesReturnedCount + data.videosReturnedCount;
          setTotalCount(imageVideoCount);
        }
      } catch (error) {
        console.error("Error fetching count:", error);
      }
    };

    fetchCount();
  }, []);

  return (
    <SectionBlock title="Creative Evolution">
      <p className="mb-6 text-2xl leading-relaxed">
        As I became more proficient with computers, I started experimenting with creative software. Using basic tools, I created short home videos, school projects, and personal
        requests, with each one pushing me to be more creative and ambitious. To bring bigger ideas to life, I began working with professional programs like{" "}
        <span className="dark:hidden">
          <Icon icon="sonyVegasPro" alt="Sony Vegas Pro" className="-mt-1 size-4!" />
        </span>{" "}
        Sony Vegas Pro and{" "}
        <span className="dark:hidden">
          <Icon icon="hitfilmExpress" alt="HitFilm Express" className="-mt-1 size-4!" />
        </span>{" "}
        HitFilm Express, creating and managing online content for myself and clients. Over time, this evolved into using industry-standard tools from the Adobe Creative Suite,
        including{" "}
        <span className="dark:hidden">
          <Icon icon="adobePhotoshop" alt="Adobe Photoshop" className="-mt-1 size-4!" />
        </span>{" "}
        Photoshop,{" "}
        <span className="dark:hidden">
          <Icon icon="adobePremiere" alt="Adobe Premiere Pro" className="-mt-1 size-4!" />
        </span>{" "}
        Premiere Pro, and{" "}
        <span className="dark:hidden">
          <Icon icon="adobeAfterEffects" alt="Adobe After Effects" className="-mt-1 size-4!" />
        </span>{" "}
        After Effects. Hence, this has allowed me to pursue a freelance career as a video editor and graphic designer, attracting clients and enabling me to turn diverse ideas into
        engaging visual stories and designs.
      </p>

      <p className="mb-6 text-2xl leading-relaxed">
        To date, I have created over {totalCount > 0 ? totalCount : "..."} pieces of creative content between video and graphic design, which includes:
      </p>

      <div className="flex flex-col gap-4">
        <ProjectGalleryCard className="max-w-3/4" dataFancybox="world-in-union--key-art-background-animation" index={0} />
        <ProjectGalleryCard className="max-w-3/4" dataFancybox="" index={1} />
        <ProjectGalleryCard className="max-w-3/4" dataFancybox="" index={2} />
        <ProjectGalleryCard className="max-w-3/4" dataFancybox="" index={3} />
      </div>
    </SectionBlock>
  );
};
