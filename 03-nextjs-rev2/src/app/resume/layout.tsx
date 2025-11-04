import { NavBar } from "@/components/ui/NavBar";
import { FaFile } from "react-icons/fa6";
import { RouteInfo } from "@/constants/AppInfo";

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="resume" className="flex h-screen w-screen flex-col overflow-hidden relative">
      <NavBar title="Resume" icons={[<FaFile />]} borderColor={RouteInfo.resume.hexColor} />
      {children}
    </main>
  );
}
