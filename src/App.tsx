import HeroSection from "./sections/HeroSection";
import Footer from "./components/Footer";
import ProjectsSection from "./sections/ProjectsSection";
import BackgroundSection from "./sections/BackgroundSection";
import NavBar from "./components/NavBar";

function App() {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <ProjectsSection />
      <BackgroundSection />
      <Footer />
    </main>
  );
}

export default App;
