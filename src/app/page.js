import { Navbar, Footer, SideSectionNav } from "@/components/layout";
import {
  PortfolioCoverSection,
  HeroSection,
  FocusBanner,
  SkillsSection,
  ProjectsSection,
  ExperienceSection,
  ContactSection,
  AiWorkflowSection,
  AutomationSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <SideSectionNav />
      <main className="flex-1">
        <PortfolioCoverSection />
        <HeroSection />
        <FocusBanner />
        <SkillsSection />
        <AiWorkflowSection />
        <AutomationSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
