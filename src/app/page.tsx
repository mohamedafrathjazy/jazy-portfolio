import { Hero } from "@/components/sections/Hero";
import { SecurityTicker } from "@/components/SecurityTicker";
import { Stats } from "@/components/sections/Stats";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Infrastructure } from "@/components/sections/Infrastructure";
import { Projects } from "@/components/sections/Projects";
import { Security } from "@/components/sections/Security";
import { Journey } from "@/components/sections/Journey";
import { Credentials } from "@/components/sections/Credentials";
import { KnowledgePreview } from "@/components/sections/KnowledgePreview";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <SecurityTicker />
      <Stats />
      <Ecosystem />
      <Infrastructure />
      <Projects />
      <Security />
      <Journey />
      <Credentials />
      <KnowledgePreview />
      <Contact />
    </>
  );
}
