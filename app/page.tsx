import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import About from "./components/About";
import Certifications from "./components/Certifications";
import Publications from "./components/Publications";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <About />
      <Certifications />
      <Publications />
      <Projects />
      <Contact />
    </main>
  );
}