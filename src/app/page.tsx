import Image from "next/image";
import { Hero } from "@/components/sections/hero";
import { Timeline } from "@/components/sections/timeline";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Future } from "@/components/sections/future";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent overflow-x-hidden">
      <Hero />
      <Timeline />
      <Projects />
      <Skills />
      <Future />
    </main>
  );
}
