import Hero from "./Components/Hero/Hero";
import About from "./Components/About/About";
import History from "./Components/History/History";
import Projects from "./Components/Projects/Projects";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import BuilderCursor from "./Components/Builder/BuilderCursor";

export default function Home() {
  return (
    <main>
      <BuilderCursor />
      <Hero />
      <About />
      <History />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
