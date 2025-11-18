import Navbar from '@components/common/Navbar';
import Footer from '@components/common/Footer';
import Hero from '@components/sections/Hero';
import About from '@components/sections/About';
import Skills from '@components/sections/Skills';
import Projects from '@components/sections/Projects';
import Experience from '@components/sections/Experience';
import Contact from '@components/sections/Contact';

const Home = () => {
  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
