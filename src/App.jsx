// Main layout component: renders navigation, the Home section and empty section placeholders.
import { useEffect } from 'react';
import { siteInfo } from './content.js';
import { useMagneticButtons } from './utils/useMagneticButtons.js';
import Navbar from './sections/Navbar.jsx';
import HomeToAbout from './sections/HomeToAbout.jsx';
import Home from './sections/Home.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Experience from './sections/Experience.jsx';
import ExperienceToContact from './sections/ExperienceToContact.jsx';
import Contact from './sections/Contact.jsx';

function App() {
  // Enable subtle magnetic pull on all pill buttons across the site.
  useMagneticButtons();

  // Keep the browser tab title synced with content.js.
  useEffect(() => {
    document.title = siteInfo.pageTitle;
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HomeToAbout home={<Home />} about={<About />} />
        <Skills />
        <Projects />
        <Experience />
        <ExperienceToContact>
          <Contact />
        </ExperienceToContact>
      </main>
    </>
  );
}

export default App;
