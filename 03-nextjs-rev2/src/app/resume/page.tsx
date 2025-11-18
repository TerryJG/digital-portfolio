"use client";
import { FaCodepen, FaGithub, FaInstagram, FaYoutube } from "react-icons/fa6";
import { ExecutiveSummary } from "@/app/resume/_content";

export default function Resume() {
  return (
    <section id="resume--container" className="h-screen w-screen flex-col flex items-center py-10 px-24 gap-4">
      <section className="flex-center">
        <h1 className="font-bold text-4xl">
          Terrance <span className="font-semibold">Gibson</span>
        </h1>
        <span className="text-md flex gap-1">
          <address className="not-italic">gibson.terrance.bs@gmail.com</address>
        </span>
        <span className="flex gap-4 text-2xl pt-2">
          <FaGithub />
          <FaCodepen />
          <FaYoutube />
          <FaInstagram />
        </span>
      </section>

      <ExecutiveSummary />

      <section>Skills</section>
      <section>Awards</section>
      <section>Education</section>
    </section>
  );
}
