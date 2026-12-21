import Contact from '../components/Contact';
import Education from '../components/Education';
import Experience from '../components/Experience';
import Hero from '../components/Hero';
import Nav from '../components/Nav';
import Projects from '../components/Projects';
import Scene from '../components/Scene';
import Skills from '../components/Skills';

export default function Page() {
  return (
    <>
      <Scene />
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer>Made by Debaditya Singh</footer>
    </>
  );
}
