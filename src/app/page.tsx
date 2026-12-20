import { ExperienceAndContact } from "@/components/ExperienceAndContact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesAndStack } from "@/components/ServicesAndStack";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <ServicesAndStack />
        <ExperienceAndContact />
      </main>
      <Footer />
    </div>
  );
}
