import { useTime } from "@/hooks/useTime";
import { Icon } from "@/components/ui";

export const ExecutiveSummary = () => {
  const { time } = useTime();
  const hour = time.hour();

  let greeting = "Good day";
  if (hour >= 5 && hour < 12) greeting = "Good morning"; // 5am to 11:59am
  else if (hour >= 12 && hour < 17) greeting = "Good afternoon"; // 12pm to 4:59pm
  else if (hour >= 17 && hour < 23) greeting = "Good evening"; // 5pm to 10:59pm
  else greeting = "Good night";

  return (
    <section className="text-center flex flex-col gap-4">
      <p>{greeting}! I’m a video editor, graphic designer, and web developer with a passion for creating digital media through creative software and modern web technologies.</p>

      <p>
        My journey began at a young age with a curious fascination for computers. I loved exploring how they worked, often tinkering with settings and peripherals just to see what
        would happen. As I experimented (and occasionally broke a few things), I developed strong problem-solving skills of learning how to figure out what went wrong, find the
        best solution, and readjust my approach when needed. Over time, assisting others with their technical issues gave me the confidence and skills to troubleshoot and repair
        computers.
      </p>

      <p>
        As I became more proficient with computers, I started experimenting with creative software. Using basic tools, I created short home videos, school projects, and personal
        requests, with each one pushing me to be more creative and ambitious. To bring bigger ideas to life, I began working with professional programs like{" "}
        <span className="dark:hidden">
          <Icon icon="sonyVegasPro" alt="Sony Vegas Pro" className="size-4! -mt-1" />
        </span>{" "}
        Sony Vegas Pro and{" "}
        <span className="dark:hidden">
          <Icon icon="hitfilmExpress" alt="HitFilm Express" className="size-4! -mt-1" />
        </span>{" "}
        HitFilm Express, creating and managing online content for myself and clients. Over time, this evolved into using industry-standard tools from the Adobe Creative Suite,
        including{" "}
        <span className="dark:hidden">
          <Icon icon="adobePhotoshop" alt="Adobe Photoshop" className="size-4! -mt-1" />
        </span>{" "}
        Photoshop,{" "}
        <span className="dark:hidden">
          <Icon icon="adobePremiere" alt="Adobe Premiere Pro" className="size-4! -mt-1" />
        </span>{" "}
        Premiere Pro, and{" "}
        <span className="dark:hidden">
          <Icon icon="adobeAfterEffects" alt="Adobe After Effects" className="size-4! -mt-1" />
        </span>{" "}
        After Effects. Hence, this has allowed me to pursue a freelance career as a video editor and graphic designer, attracting clients and enabling me to turn diverse ideas into
        engaging visual stories and designs.
      </p>

      <p>
        By combining my passion for technology with my skills in creating digital media, I naturally gravitated toward web development as a way to share my work in a more
        accessible, interactive, and engaging format. I started with drag-and-drop builders like{" "}
        <span className="dark:hidden">
          <Icon icon="wix" alt="Wix" className="size-4! -mt-1" />
        </span>{" "}
        Wix and{" "}
        <span className="dark:hidden">
          <Icon icon="wix" alt="Wordpress" className="size-4! -mt-1" />
        </span>{" "}
        WordPress, creating websites for personal projects and requests that let me bring my creative ideas to life online. As my interest in web technology grew, I began building
        custom websites using{" "}
        <span className="dark:hidden">
          <Icon icon="html" alt="HTML" className="size-4! -mt-1" />
        </span>{" "}
        HTML,{" "}
        <span className="dark:hidden">
          <Icon icon="css" alt="CSS" className="size-4! -mt-1" />
        </span>{" "}
        CSS, and{" "}
        <span className="dark:hidden">
          <Icon icon="javascript" alt="JavaScript" className="size-4! -mt-1" />
        </span>{" "}
        JavaScript. This new passion pushed me even further to build web applications with industry-standard tools such as{" "}
        <span className="dark:hidden">
          <Icon icon="react" alt="React" className="size-4! -mt-1" />
        </span>{" "}
        React. Now, while pursuing an Associate’s degree in Software Engineering, I’m able to design and develop digital experiences that combine creativity with functionality.
      </p>
    </section>
  );
};