import Hero from "./sections/Hero.tsx";
import ShowcaseSection from "./sections/ShowcaseSection.tsx";
import NavBar from "./components/NavBar";
import LogoSection from "./sections/LogoSection.tsx";
import FeatureCards from "./sections/FeatureCards.tsx";
import ExperienceSection from "./sections/ExperienceSection.tsx";
import TechStack from "./sections/TechStack.tsx";
import EngineeringActivity from "./sections/EngineeringActivity.tsx";
import Contact from "./sections/Contact.tsx";
import Footer from "./components/Footer.tsx";

const App = () => {
  return (
    <>
      <NavBar />
      <Hero />
      <ShowcaseSection />
      <LogoSection />
      <FeatureCards />
      <ExperienceSection />
      <TechStack />
      <EngineeringActivity />
      <Contact />
      <Footer />
    </>
  );
};
export default App;
