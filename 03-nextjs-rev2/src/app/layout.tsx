import { type Metadata } from "next";
import Script from "next/script";
import { Inter, DM_Serif_Text } from "next/font/google";
import { Provider } from "jotai";
import faviconLight from "./favicon-light.webp";
import faviconDark from "./favicon-dark.webp";
import Loader from "@/components/ui/Loader";
import { PageTransitionOverlay } from "@/components/PageTransitionOverlay";
import "./globals.css";

const primaryFont = Inter({
  variable: "--font-primary",
  subsets: ["latin"],
});

const dmSerifText = DM_Serif_Text({
  variable: "--font-dm-serif-text",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Digital Portfolio - Terrance Gibson",
  description: "Digital Portfolio of Terrance Gibson",
  icons: {
    icon: [
      {
        media: "(prefers-color-scheme: light)",
        url: faviconLight.src,
        href: faviconLight.src,
      },
      {
        media: "(prefers-color-scheme: dark)",
        url: faviconDark.src,
        href: faviconDark.src,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script crossOrigin="anonymous" src="//unpkg.com/react-scan/dist/auto.global.js" />
      </head>
      <body className={`${primaryFont.variable} ${dmSerifText.variable} bg-neutral-800 antialiased`}>
        <Provider>
          {children}
          <PageTransitionOverlay />
          <Loader />
        </Provider>
      </body>
    </html>
  );
}
