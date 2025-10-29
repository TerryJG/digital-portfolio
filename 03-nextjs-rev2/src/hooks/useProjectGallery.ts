import { useState, useCallback, useEffect, useMemo } from "react";
import { useSetAtom } from "jotai";
import { projectsLoadingAtom } from "@/app/projects/atoms";
import { loaderVisibleAtom } from "@/components/ui/Loader";
import { ProjectItem } from "@/types";
import { useFetch } from "@/hooks/useFetch";

interface ItemDimensions {
  width: number;
  height: number;
}

export function useProjectGallery(category: string) {
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const [itemDimensions, setItemDimensions] = useState<Record<string, ItemDimensions>>({});
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null);
  const [columnCount, setColumnCount] = useState(4);
  
  const setProjectsLoading = useSetAtom(projectsLoadingAtom);
  const setLoaderVisible = useSetAtom(loaderVisibleAtom);

  // Responsive columns
  useEffect(() => {
    const updateColumnCount = () => {
      const width = window.innerWidth;
      if (width < 640) setColumnCount(1);
      else if (width < 1024) setColumnCount(2);
      else if (width < 1280) setColumnCount(3);
      else setColumnCount(4);
    };

    updateColumnCount();
    window.addEventListener("resize", updateColumnCount);
    return () => window.removeEventListener("resize", updateColumnCount);
  }, []);

  // Reset visible items when category changes
  useEffect(() => {
    setVisibleItems(new Set());
  }, [category]);

  // Determine if it's a contentType filter or category slug
  const isContentType = ['video', 'image', 'programming'].includes(category);
  
  // Fetch data
  const itemsEndpoint = useMemo(() => {
    if (category === "*") {
      return "/api/items";
    } else if (isContentType) {
      return `/api/items?contentType=${category}`;
    } else {
      return `/api/items/${category}`;
    }
  }, [category, isContentType]);

  const { data: itemsData, loading: itemsLoading } = useFetch<{ contentData: ProjectItem[] }>(itemsEndpoint);

  const allItems = useMemo(
    () => itemsData?.contentData || [],
    [itemsData]
  );

  // Update loading state when data is ready
  useEffect(() => {
    if (!itemsLoading && itemsData) {
      setProjectsLoading(false);
      setLoaderVisible(false);
    }
  }, [itemsLoading, itemsData, setProjectsLoading, setLoaderVisible]);

  // Masonry layout calculation
  const columns = useMemo(() => {
    const cols: ProjectItem[][] = Array.from({ length: columnCount }, () => []);
    const colHeights = Array(columnCount).fill(0);

    allItems.forEach((item) => {
      const itemId = item._id;
      const dimensions = itemDimensions[itemId];
      const shortestColIndex = colHeights.indexOf(Math.min(...colHeights));

      cols[shortestColIndex].push(item);

      if (dimensions) {
        colHeights[shortestColIndex] += dimensions.height / dimensions.width;
      } else {
        colHeights[shortestColIndex] += item.contentType === "video" ? 9 / 16 : 1;
      }
    });

    return cols;
  }, [allItems, columnCount, itemDimensions]);

  const handleImageLoad = useCallback((itemId: string, img: HTMLImageElement) => {
    setItemDimensions((prev) => ({
      ...prev,
      [itemId]: {
        width: img.naturalWidth,
        height: img.naturalHeight,
      },
    }));
    setVisibleItems((prev) => new Set(prev).add(itemId));
  }, []);

  const handleVideoHover = useCallback((itemId: string | null) => {
    setHoveredVideo(itemId);
  }, []);

  return {
    hoveredVideo,
    visibleItems,
    itemDimensions,
    columns,
    allItems,
    isLoading: itemsLoading || !itemsData,
    handleImageLoad,
    handleVideoHover,
  };
}