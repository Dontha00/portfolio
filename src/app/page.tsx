import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import GradientMesh from "@/components/GradientMesh";
import ATSResume from "@/components/ATSResume";

export default function Home() {
  return (
    <main className="relative w-full bg-[#121212]">
      <CustomCursor />
      <GradientMesh />
      <Navbar />
      <ScrollyCanvas />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <ATSResume />
    </main>
  );
}
