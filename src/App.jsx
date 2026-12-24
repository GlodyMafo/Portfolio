
import Navbar from "./components/layout/Navbar.jsx";
import Hero from "./components/sections/Hero.jsx";

function App() {
  return (
    <>
      <Navbar />

      <main
        id="main-content"
        className="min-h-screen bg-obsidian text-ivory"
      >
        <Hero />
      </main>
    </>
  );
}

export default App;
