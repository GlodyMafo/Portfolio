import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import About from "./components/sections/About";
import Expertise from "./components/sections/Expertise";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
// import VisualDesign from "./components/sections/VisualDesign";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Projects />
        {/* <VisualDesign /> */}
        <About />
        <Expertise />
        <Experience />
        <Education /> 
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default App;
