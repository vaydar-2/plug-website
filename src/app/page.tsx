import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CodeShowcase } from "@/components/CodeShowcase";
import { ProblemSolution } from "@/components/ProblemSolution";
import { Features } from "@/components/Features";
import { Architecture } from "@/components/Architecture";
import { Adapters } from "@/components/Adapters";
import { CliExperience } from "@/components/CliExperience";
import { Downloads } from "@/components/Downloads";
import { GettingStarted } from "@/components/GettingStarted";
import { Community } from "@/components/Community";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#171717] dark:bg-[#171717] dark:text-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CodeShowcase />
        <ProblemSolution />
        <Features />
        <Architecture />
        <Adapters />
        <CliExperience />
        <Downloads />
        <GettingStarted />
        <Community />
      </main>
      <Footer />
    </div>
  );
}
