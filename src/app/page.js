import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import EmailSection from "./components/EmailSection";
import Footer from "./components/Footer";
import Events from "./components/Events";
import SkillsSection from "./components/SkillsSection";
import BlogsSection from "./components/BlogsSection";

const KenteDivider = () => (
  <div className="w-full h-1 bg-gradient-to-r from-gold via-ember via-teal to-green" />
);

export default function Home() {
  return (
    <main className="relative">
      {/* Fixed Kente stripe at very top */}
      <div className="fixed top-0 left-0 right-0 h-2 z-50 bg-gradient-to-r from-gold via-ember via-teal to-green" />
      
      {/* Background layer */}
      <div className="fixed inset-0 -z-10 bg-forest-night">
        <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_30%_40%,rgba(212,160,23,0.07),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_600px_at_80%_60%,rgba(10,191,163,0.05),transparent)]" />
      </div>
      
      <Navbar />
      
      {/* Hero - Full viewport height */}
      <section className="min-h-screen flex items-center pt-16">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-[1200px]">
          <HeroSection />
        </div>
      </section>
      
      <KenteDivider />
      
      {/* About Section */}
      <section className="py-20 md:py-20">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-[1200px]">
          <AboutSection />
        </div>
      </section>
      
      <KenteDivider />
      
      {/* Skills Section */}
      <section className="py-20 md:py-20">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-[1200px]">
          <SkillsSection />
        </div>
      </section>
      
      <KenteDivider />
      
      {/* Work & Experience */}
      <section className="py-20 md:py-20">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-[1200px]">
          <Events />
        </div>
      </section>
      
      <KenteDivider />
      
      {/* Projects */}
      <section className="py-20 md:py-20">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-[1200px]">
          <ProjectsSection />
        </div>
      </section>
      
      <KenteDivider />
      
      {/* Media & Writing */}
      <section className="py-20 md:py-20">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-[1200px]">
          <BlogsSection />
        </div>
      </section>
      
      <KenteDivider />
      
      {/* Contact */}
      <section className="py-20 md:py-20">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-[1200px]">
          <EmailSection />
        </div>
      </section>
      
      <Footer />
    </main>
  );
}