import { useTime } from "@/hooks/useTime";
import { WordRotate } from "@/components/ui/word-rotate";
import { SectionBlock } from "@/app/resume/_components";

const TimeBasedGreeting = () => {
  const { time } = useTime();
  const hour = time.hour();

  let greeting = "Good day";
  if (hour >= 5 && hour < 12)
    greeting = "Good Morning"; // 5am to 11:59am
  else if (hour >= 12 && hour < 17)
    greeting = "Good Afternoon"; // 12pm to 4:59pm
  else if (hour >= 17 && hour < 23)
    greeting = "Good Evening"; // 5pm to 10:59pm
  else greeting = "Good night";
  return <>{greeting}! </>;
};

export const ExecutiveSummary = () => {
  return (
    <SectionBlock>
      <p className="text-5xl font-bold">
        <TimeBasedGreeting />
      </p>
      <p className="flex items-center gap-2 text-4xl">
        My name is <span className="font-semibold underline">Terrance Gibson</span> and I'm a <WordRotate words={["Video Editor", "Graphic Designer", "Web Developer"]} />
      </p>
      <p className="text-2xl">with a passion for creating digital media through creative software and modern web technologies.</p>
    </SectionBlock>
  );
};
