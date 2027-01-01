import { atom } from "jotai";
import { CategoryTypes } from "@/types";

export const activeCategoryAtom = atom<string>("*");
export const activeItemAtom = atom<string | null>(null);
export const activeCategoryDataAtom = atom<CategoryTypes | null>(null);
export const projectsLoadingAtom = atom<boolean>(false);
