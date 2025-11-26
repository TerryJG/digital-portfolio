"use client";
import styles from "./layout.module.css";

export default function AutomatedBankTellerTermsLayout({ children }: { children: React.ReactNode }) {
  return <section className={`${styles["font-cascadia-mono"]} relative flex h-screen w-full flex-col overflow-hidden bg-[#0c0c0c] text-white`}>{children}</section>;
}
