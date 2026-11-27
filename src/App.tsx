import Hero from "./sections/Hero.tsx";
import ShowcaseSection from "./sections/ShowcaseSection.tsx";
import NavBar from "./components/NavBar";
import LogoSection from "./sections/LogoSection.tsx";
import FeatureCards from "./sections/FeatureCards.tsx";
import ExperienceSection from "./sections/ExperienceSection.tsx";

const App = () => {
  return (
    <>
      <NavBar />
      <Hero />
      <ShowcaseSection />
      <LogoSection />
      <FeatureCards />
      <ExperienceSection />
    </>
  );
};
export default App;
