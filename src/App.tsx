
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TeamSection from "./components/TeamSection";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="
      min-h-screen
      bg-[var(--background)]
      text-[var(--foreground)]
      transition-colors duration-300
    ">
      <Navbar />

      <Hero />

      <TeamSection />

      <Footer />
    </main>
  );
}

export default App;
