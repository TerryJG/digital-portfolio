"use client";
import { atom, useAtom } from "jotai";

export type PageType = "landing" | "projects";

export const currentPageAtom = atom<PageType>("landing");

export function usePageNavigation() {
  const [currentPage, setCurrentPage] = useAtom(currentPageAtom);

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
  };

  return { currentPage, navigateTo };
}
