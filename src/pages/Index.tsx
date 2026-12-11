import { useState, useCallback } from "react";
import SidebarNav from "@/components/SidebarNav";
import MobileNav from "@/components/MobileNav";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import PoliciesSection from "@/components/PoliciesSection";
import CrosswordSection from "@/components/CrosswordSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import StatusBar from "@/components/StatusBar";
import { StatusProvider } from "@/context/StatusContext";
import { LanguageProvider } from "@/context/LanguageContext";

const Index = () => {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToElement = useCallback((elementId: string) => {
    const el = document.getElementById(elementId);
    if (!el) return;
    const main = document.querySelector("main");
    const isDesktop = window.innerWidth >= 1024;
    const headerOffset = isDesktop ? 16 : 88 + 16;

    if (isDesktop && main) {
      const elTop = el.getBoundingClientRect().top + main.scrollTop;
      main.scrollTo({ top: elTop - headerOffset, behavior: "instant" as ScrollBehavior });
    } else {
      const elTop = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elTop - headerOffset, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  const handleNavigate = useCallback((section: string) => {
    if (section === "logo") {
      setActiveSection("home");
      const main = document.querySelector("main");
      if (main) main.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    } else if (section === "home") {
      setActiveSection("home");
      scrollToElement("hero-headline");
    } else {
      setActiveSection(section);
      scrollToElement(section);
    }
  }, [scrollToElement]);

  return (
    <LanguageProvider>
      <StatusProvider>
        <div className="min-h-screen pb-6">
          <SidebarNav activeSection={activeSection} onNavigate={handleNavigate} />
          <MobileNav activeSection={activeSection} onNavigate={handleNavigate} />

          <main className="lg:ml-[30vw] pt-[88px] lg:pt-0 lg:h-screen lg:overflow-y-auto">
            <HeroSection onContactClick={() => handleNavigate("contact")} />
            <ServicesSection />
            <AboutSection />
            <PoliciesSection />
            <CrosswordSection />
            <ContactSection />
            <Footer />
          </main>

          <StatusBar />
        </div>
      </StatusProvider>
    </LanguageProvider>
  );
};

export default Index;
