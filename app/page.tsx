import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ProjectsExperience from "@/components/ProjectsExperience";
import ContactFooter from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070707] text-white">
      <Navbar />
      <main>
        <Hero />
        <div className="mx-auto max-w-6xl space-y-24 px-6 pb-24">
          <Services />
          <About />
          <Skills />
          <ProjectsExperience />
          <ContactFooter />
        </div>
      </main>
    </div>
  );
}