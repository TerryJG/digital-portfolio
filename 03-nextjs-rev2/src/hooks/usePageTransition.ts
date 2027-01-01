"use client";
import { atom, useSetAtom } from "jotai";

export const pageTransitionVisibleAtom = atom(false);
export const pageTransitionTextAtom = atom<string | React.ReactNode>("");
export const pageTransitionIconsAtom = atom<React.ReactNode>(null);
export const pageTransitionLineColorAtom = atom("bg-amber-400");

export function usePageTransition() {
  const setVisible = useSetAtom(pageTransitionVisibleAtom);
  const setText = useSetAtom(pageTransitionTextAtom);
  const setIcons = useSetAtom(pageTransitionIconsAtom);
  const setLineColor = useSetAtom(pageTransitionLineColorAtom);

  /** .show requires text (string) to update the page transition text state  */
  const show = (text: string | React.ReactNode = "", icons?: React.ReactNode, lineColor?: string) => {
    setText(text);
    if (icons) setIcons(icons);
    if (lineColor) setLineColor(lineColor);
    setVisible(true);
  };

  const hide = () => setVisible(false);

  return { show, hide, setText, setIcons, setLineColor };
}
