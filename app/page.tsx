import { RedesignHome } from "@/components/portfolio-redesign";
import { portfolioRedesign } from "@/lib/portfolio-redesign";
import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { SkillsSection } from "@/components/skills-section";
import { ContactSection } from "@/components/contact-section";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AboutSection } from "@/components/about-me-section";
import { VisuallyHidden } from "@/components/visually-hidden";
import { ScrollToTop } from "@/components/scroll-to-top";
import { StickyContactButton } from "@/components/sticky-contact-button";
import { MobileNavigation } from "@/components/mobile-navigation";
import { ReadingSection } from "@/components/reading-section";

export default function HomePage() {
  if (portfolioRedesign) return <RedesignHome />;

  return (
    <>
      <Navbar />
      <MobileNavigation />
      <main id="top" className="site-grid relative overflow-hidden">
        <VisuallyHidden as="h1">
          Pratyush Kumar – Distributed systems engineer portfolio
        </VisuallyHidden>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_52%)] dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.14),_transparent_52%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-[38rem] h-72 bg-[linear-gradient(to_bottom,transparent,rgba(248,250,252,0.72),transparent)] dark:bg-[linear-gradient(to_bottom,transparent,rgba(15,23,42,0.42),transparent)]" />
        <ScrollToTop />
        <StickyContactButton />
        <section className="relative">
          <Hero />
        </section>
        <AboutSection />
        <ProjectsSection />
        <ReadingSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
