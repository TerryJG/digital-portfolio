import { Icon } from "@/components/ui";
import { SectionBlock } from "@/app/resume/_components";

export const WebDevelopment = () => {
  return (
    <SectionBlock title="Web Development Journey">
      <p className="text-2xl leading-relaxed">
        By combining my passion for technology with my skills in creating digital media, I naturally gravitated toward web development as a way to share my work in a more
        accessible, interactive, and engaging format. I started with drag-and-drop builders like{" "}
        <span className="dark:hidden">
          <Icon icon="wix" alt="Wix" className="-mt-1 size-4!" />
        </span>{" "}
        Wix and{" "}
        <span className="dark:hidden">
          <Icon icon="wix" alt="Wordpress" className="-mt-1 size-4!" />
        </span>{" "}
        WordPress, creating websites for personal projects and requests that let me bring my creative ideas to life online. As my interest in web technology grew, I began building
        custom websites using{" "}
        <span className="dark:hidden">
          <Icon icon="html" alt="HTML" className="-mt-1 size-4!" />
        </span>{" "}
        HTML,{" "}
        <span className="dark:hidden">
          <Icon icon="css" alt="CSS" className="-mt-1 size-4!" />
        </span>{" "}
        CSS, and{" "}
        <span className="dark:hidden">
          <Icon icon="javascript" alt="JavaScript" className="-mt-1 size-4!" />
        </span>{" "}
        JavaScript. This new passion pushed me even further to build web applications with industry-standard tools such as{" "}
        <span className="dark:hidden">
          <Icon icon="react" alt="React" className="-mt-1 size-4!" />
        </span>{" "}
        React. Now, while pursuing an Associate's degree in Software Engineering, I'm able to design and develop digital experiences that combine creativity with functionality.
      </p>
    </SectionBlock>
  );
};
