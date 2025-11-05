"use client";
import { useTime } from "@/hooks/useTime";

const ExecutiveSummary = () => {
  const { time } = useTime();
  const hour = time.hour();

  let greeting = "Good day";
  if (hour >= 5 && hour < 12) greeting = "Good morning"; // 5am to 11:59am
  else if (hour >= 12 && hour < 17) greeting = "Good afternoon"; // 12pm to 4:59pm
  else if (hour >= 17 && hour < 23) greeting = "Good evening"; // 5pm to 10:59pm
  else greeting = "Good night";

  return (
    <section>
      <p>{greeting}! I’m a video editor, graphic designer, and web developer with a passion for creating digital media through creative software and modern web technologies.</p>

      <p>
        My journey began at a young age with a curious fascination for computers. I loved exploring how they worked, often tinkering with settings and peripherals just to see what
        would happen. As I experimented (and occasionally broke a few things), I developed strong problem-solving skills of learning how to figure out what went wrong, find the
        best solution, and readjust my approach when needed. Over time, assisting others with their technical issues gave me the confidence and skills to troubleshoot and repair
        computers.
      </p>

      <p>
        As I became more proficient with computers, I started experimenting with creative software. Using basic tools, I created short home videos, school projects, and personal
        requests, with each one pushing me to be more creative and ambitious. To bring bigger ideas to life, I began working with professional programs like Sony Vegas Pro and
        HitFilm Express, creating and managing online content for myself and clients. Over time, this evolved into using industry-standard tools from the Adobe Creative Suite,
        including Photoshop, Premiere Pro, and After Effects. Hence, this has allowed me to pursue a freelance career as a video editor and graphic designer, attracting clients and
        enabling me to turn diverse ideas into engaging visual stories and designs.
      </p>

      <p>
        By combining my passion for technology with my skills in creating digital media, I naturally gravitated toward web development as a way to share my work in a more
        accessible, interactive, and engaging format. I started with drag-and-drop builders like Wix and WordPress, creating websites for personal projects and requests that let me
        bring my creative ideas to life online. As my interest in web technology grew, I began building custom websites using HTML, CSS, and JavaScript. This new passion pushed me
        even further to build web applications with industry-standard tools such as React. Now, while pursuing an Associate’s degree in Software Engineering, I’m able to design and
        develop digital experiences that combine creativity with functionality.
      </p>
    </section>
  );
};

export default function Resume() {
  return (
    <section id="resume--container" className="h-screen w-screen flex-col flex items-center">
      <section>
        <h1>Terrance Gibson</h1>
        <p>gibson.terrance.bs@gmail.com</p>
        <p>Github, Youtube, Codepen, Instagram</p>
      </section>

      <ExecutiveSummary />
    </section>
  );
}
