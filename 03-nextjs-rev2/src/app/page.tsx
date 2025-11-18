"use client";
import Link from "next/link";
import Image from "next/image";
import profileImage from "../assets/images/profile-img.webp";
import { Icon } from "@/components/ui/Icon";
import { NavButton } from "@/components/ui/NavButton";
import { DayIndicator, Clock, Location, Weather, VideoPlayer } from "@/components";
import { externalLinks } from "@/constants/externalLinks";
import { usePageTransition } from "@/hooks/usePageTransition";
import { FaCode, FaFile, FaImage, FaPlay } from "react-icons/fa6";

const ProfileImage = () => {
  return (
    <section id="profile-img" className="mb-4 flex justify-center md:mb-6">
      <div className="h-24 w-24 rounded-full bg-linear-to-br from-neutral-100 to-neutral-300 p-0.5 md:h-32 md:w-32">
        <Image src={profileImage} width={128} height={128} alt="Terrance Gibson" className="h-full w-full rounded-full object-cover" />
      </div>
    </section>
  );
};

const NameAddress = () => {
  return (
    <section id="name-and-address" className="mb-4 flex flex-col text-center md:mb-6">
      <h1 className="text-2xl font-light text-neutral-100 md:text-4xl">
        <span className="font-semibold">Terrance</span> Gibson
      </h1>
      <section className="text-sm text-neutral-300 md:text-base">
        <p>Video Editor. Graphic Designer. Web Developer.</p>
      </section>
      <address className="text-sm text-neutral-400 not-italic">
        <a href="mailto:gibson.terrance.bs@gmail.com" className="link-underline md:link">
          gibson.terrance.bs@gmail.com
        </a>
      </address>
    </section>
  );
};

const SkillsOverview = () => (
  <section id="skills-overview" className="mb-4 text-center text-sm text-neutral-300 md:mb-6 [&_p]:leading-5 md:[&_p]:leading-6">
    <p className="mb-2 md:mb-3">
      Experienced in using Adobe Creative Suite including: <Icon icon="adobePremiere" alt="Adobe Premiere Pro" /> Adobe Premiere Pro,{" "}
      <Icon icon="adobeAfterEffects" alt="Adobe After Effects" /> Adobe After Effects, and <Icon icon="adobePhotoshop" alt="Adobe Photoshop" /> Adobe Photoshop.
    </p>
    <p>
      Proficient hands-on experience with <Icon icon="windows" alt="Windows" twSize="w-4 h-4" /> Windows and <Icon icon="linux" alt="Linux" twSize="w-4 h-4" /> Linux, with
      technical knowledge of web technologies such as{" "}
      <span className="dark:hidden">
        <Icon icon="html" alt="HTML" />
      </span>
      <span className="hidden dark:inline">
        <Icon icon="htmlDark" alt="HTML" />
      </span>{" "}
      HTML,{" "}
      <span className="dark:hidden">
        <Icon icon="css" alt="CSS" />
      </span>
      <span className="hidden dark:inline">
        <Icon icon="cssDark" alt="CSS" />
      </span>{" "}
      CSS, <Icon icon="javascript" alt="Javascript" twSize="w-4 h-4" /> Javascript, and <Icon icon="react" alt="React" twSize="w-4 h-4" /> React.
    </p>
  </section>
);

const NavButtons = () => {
  const pageTransition = usePageTransition();

  return (
    <section id="navigation" className="mb-4 text-sm text-neutral-300 md:mb-6">
      <p className="mb-3 text-center leading-relaxed md:mb-4">My work focuses on creating unique digital experiences for clients using creative and technical software.</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Link
          href="/projects"
          onClick={() => {
            pageTransition.show(
              "Projects",
              <>
                <FaPlay />
                <FaImage />
                <FaCode />
              </>,
              "bg-amber-400"
            );
          }}
        >
          <NavButton color="amber">Browse Projects</NavButton>
        </Link>
        {/* <Link
          href="/resume"
          onClick={() => {
            pageTransition.show(
              "Resume",
              <>
                <FaFile />
              </>,
              "bg-sky-400"
            );
          }}>
          <NavButton color="sky">View Resume</NavButton>
        </Link>
        <Link
          href="/contact"
          onClick={() => {
            pageTransition.show("Contact", undefined, "bg-emerald-400");
          }}>
          <NavButton color="emerald">Contact</NavButton>
        </Link> */}
      </div>
    </section>
  );
};

const ExternalLinks = () => (
  <section id="external-links" className="border-t border-neutral-700 pt-3 md:pt-4">
    <div className="flex justify-center gap-4 md:gap-6">
      <Link
        href={externalLinks.github.url}
        target="_blank"
        className="text-xs text-neutral-400 transition-colors duration-200 md:text-sm"
        style={
          {
            "--hover-color": externalLinks.github.color.oklchColor,
          } as React.CSSProperties
        }
        onMouseEnter={(e) => (e.currentTarget.style.color = externalLinks.github.color.oklchColor)}
        onMouseLeave={(e) => (e.currentTarget.style.color = "")}
      >
        GitHub
      </Link>
      <Link
        href={externalLinks.codepen.url}
        target="_blank"
        className="text-xs text-neutral-400 transition-colors duration-200 md:text-sm"
        style={
          {
            "--hover-color": externalLinks.codepen.color.oklchColor,
          } as React.CSSProperties
        }
        onMouseEnter={(e) => (e.currentTarget.style.color = externalLinks.codepen.color.oklchColor)}
        onMouseLeave={(e) => (e.currentTarget.style.color = "")}
      >
        Codepen
      </Link>
      <Link
        href={externalLinks.youtube.url}
        target="_blank"
        className="text-xs text-neutral-400 transition-colors duration-200 md:text-sm"
        style={
          {
            "--hover-color": externalLinks.youtube.color.oklchColor,
          } as React.CSSProperties
        }
        onMouseEnter={(e) => (e.currentTarget.style.color = externalLinks.youtube.color.oklchColor)}
        onMouseLeave={(e) => (e.currentTarget.style.color = "")}
      >
        YouTube
      </Link>
      <Link
        href={externalLinks.instagram.url}
        target="_blank"
        className="text-xs text-neutral-400 transition-colors duration-200 md:text-sm"
        style={
          {
            "--hover-color": externalLinks.instagram.color.oklchColor,
          } as React.CSSProperties
        }
        onMouseEnter={(e) => (e.currentTarget.style.color = externalLinks.instagram.color.oklchColor)}
        onMouseLeave={(e) => (e.currentTarget.style.color = "")}
      >
        Instagram
      </Link>
    </div>
  </section>
);

export default function LandingPage() {
  return (
    <main id="landing-page" className="font-primary relative flex h-dvh w-screen flex-col items-center justify-center gap-2 overflow-hidden p-4 md:p-6">
      {/* Background layer */}
      <div className="fixed inset-0 -z-10 bg-neutral-800" />
      {/* Video player */}
      <VideoPlayer className="opacity-10" />

      <aside id="landing-page--utils" className="relative z-10 flex flex-wrap items-center gap-2 text-xs text-neutral-400">
        <DayIndicator />
        <Clock />
        <Location />
        <Weather />
      </aside>
      <section id="landing-page--content-container" className="relative z-10 w-full max-w-md rounded-2xl bg-neutral-900/50 p-6 shadow-2xl backdrop-blur-lg md:max-w-[70%] md:p-8">
        <ProfileImage />
        <NameAddress />
        <SkillsOverview />
        <NavButtons />
        <ExternalLinks />
      </section>
    </main>
  );
}
