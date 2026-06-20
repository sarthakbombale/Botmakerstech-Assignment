import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Events from "../components/Events";
import Journey from "../components/Journey";
import About from "../components/About";
import Categories from "../components/Categories";
import CompetitionDisciplines from "../components/CompetitionDisciplines";
import WhyRegister from "../components/WhyRegister";
import JoinEcosystem from "../components/JoinEcosystem";
import SponsorsFooter from "../components/SponsorsFooter";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Events />
      <Journey />
      <About />
      <Categories />
      <CompetitionDisciplines />
      <WhyRegister />
      <JoinEcosystem />
      <SponsorsFooter />
    </>
  );
};

export default Home;