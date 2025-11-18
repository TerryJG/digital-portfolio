import { SectionBlock } from "@/app/resume/_components";
import { GrCertificate } from "react-icons/gr";
import Image from "next/image";
import CompTIA_ITFund_IMG from "@/assets/images/certs/CompTIA_ITFund.png";

type Certificate = {
  id: string;
  vendor: string;
  name: string;
  badgeImage: any;
  verifyUrl?: string;
};

const certificates: Certificate[] = [
  {
    id: "comptia-itf",
    vendor: "CompTIA",
    name: "IT Fundamentals+ (ITF+)",
    badgeImage: CompTIA_ITFund_IMG,
    verifyUrl: "#",
  },
  {
    id: "comptia-itf-2",
    vendor: "CompTIA",
    name: "IT Fundamentals+ (ITF+)",
    badgeImage: CompTIA_ITFund_IMG,
    verifyUrl: "#",
  },
  {
    id: "comptia-itf-3",
    vendor: "CompTIA",
    name: "IT Fundamentals+ (ITF+)",
    badgeImage: CompTIA_ITFund_IMG,
    verifyUrl: "#",
  },
];

export const EarlyJourney = () => {
  return (
    <SectionBlock id="resume--about-me" title="About Me">
      <p className="text-2xl leading-relaxed">
        My journey began at a young age with a curious fascination for computers. I loved exploring how they worked, often tinkering with settings and peripherals just to see what
        would happen. As I experimented (and occasionally broke a few things), I developed strong problem-solving skills of learning how to figure out what went wrong, find the
        best solution, and readjust my approach when needed. Over time, assisting others with their technical issues gave me the confidence and skills to troubleshoot and repair
        computers. This passion has led me to pursue an associates in Software Engineering with additional certificates:
      </p>
      <div className="education-certificates mt-12 flex w-full flex-1 flex-col items-center justify-evenly">
        <span className="primary-certificate flex flex-col items-center gap-2 text-center">
          <GrCertificate className="size-25" />
          <span className="w-full">
            <p className="mb-1 text-3xl font-semibold">Software Engineering</p>
            <p className="-mb-1">Associates of Applied Science</p>
            <p>Bahamas Technical and Vocational Institute</p>
          </span>
        </span>
        <ul className="certifications mt-4 flex flex-wrap justify-center gap-2">
          {certificates.map((cert) => (
            <li key={cert.id} className="certificate-item flex flex-col items-center">
              <Image width={200} height={200} alt={cert.name} className="badge" src={cert.badgeImage} />
              <p className="vendor -mb-1 pt-1 text-sm">{cert.vendor}</p>
              <p className="name">{cert.name}</p>
              {cert.verifyUrl && (
                <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="certificate-verify link-underline">
                  Verify
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </SectionBlock>
  );
};
