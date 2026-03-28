import About from "../Components/About";
import Contact from "../Components/Contact";
import CTA from "../Components/CTA";
import Experience from "../Components/Experience";
import Hero from "../Components/Hero";
import Projects from "../Components/Projects";
import Services from "../Components/Services";
import Skills from "../Components/Skills";
import Teck from "../Components/Teck";
import Testimonials from "../Components/Testimonials";

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Teck />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <Testimonials />
      <Contact />
      <CTA />
    </div>
  );
};

export default Home;
