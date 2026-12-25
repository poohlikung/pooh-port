import { Navbar, Footer, SideSectionNav } from "@/components/layout";
import {
  PortfolioCoverSection,
  HeroSection,
  FocusBanner,
  SkillsSection,
  ProjectsSection,
  ExperienceSection,
  GallerySection,
  ContactSection,
  AiWorkflowSection,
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
        <ProjectsSection />
        <ExperienceSection />
        <GallerySection />
        <AiWorkflowSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
