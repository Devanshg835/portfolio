import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import FeaturedProject from "./components/FeaturedProject";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import Certificates from "./components/Certificates";
import Achievements from "./components/Achievements";
import Gallery3D from "./components/Gallery3D";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";

export default function App() {
  return (
    <div className="bg-ink text-paper font-body">
      <CursorGlow />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <FeaturedProject />
      <Projects />
      <TechStack />
      <Certificates />
      <Achievements />
      <Gallery3D />
      <Timeline />
      <Contact />
      <Footer />
    </div>
  );
}
