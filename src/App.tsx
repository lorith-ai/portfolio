import { Navbar } from "./components/Navbar";
import NeonCursor from "./components/NeonCursor";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Demos } from "./components/Demos";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <NeonCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Demos />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
