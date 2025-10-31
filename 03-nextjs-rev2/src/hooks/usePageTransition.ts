"use client";
import { atom, useSetAtom } from "jotai";

export const pageTransitionVisibleAtom = atom(false);
export const pageTransitionTextAtom = atom<string | React.ReactNode>("");
export const pageTransitionIconsAtom = atom<React.ReactNode>(null);

export function usePageTransition() {
  const setVisible = useSetAtom(pageTransitionVisibleAtom);
  const setText = useSetAtom(pageTransitionTextAtom);
  const setIcons = useSetAtom(pageTransitionIconsAtom);

  const show = (text: string | React.ReactNode = "", icons?: React.ReactNode) => {
    setText(text);
    if (icons) setIcons(icons);
    setVisible(true);
  };

  const hide = () => setVisible(false);

  return { show, hide, setText, setIcons };
}
