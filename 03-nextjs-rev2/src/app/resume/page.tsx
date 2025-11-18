"use client";
import { ExecutiveSummary, EarlyJourney, CreativeSoftware, WebDevelopment } from "@/app/resume/_content";

export default function Resume() {
  return (
    <div id="resume--container" className="h-full w-full snap-y snap-mandatory overflow-y-auto px-20">
      <ExecutiveSummary />
      <EarlyJourney />
      <CreativeSoftware />
      <WebDevelopment />
    </div>
  );
}
