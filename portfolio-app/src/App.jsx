import React, { useEffect } from "react";
import './assets/css/styles.css';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';

// Import your JS initializer
import { initMain } from "./main";

import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import SchoolSection from "./components/SchoolSection.jsx";
import HigherSecondary from "./components/HigherSecondary.jsx";
import EngineeringSection from "./components/EngineeringSection.jsx";
import TrainingSection from "./components/TrainingSection.jsx";
import Service from "./components/Service.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  useEffect(() => {
    // Initialize AOS animations
    AOS.init({ duration: 1000 });

    // Initialize your custom JS (smooth scroll, skills, filtering, footer, back-to-top)
    const cleanup = initMain();

    // Cleanup on component unmount
    return () => {
      if (typeof cleanup === "function") cleanup();
    };
  }, []);

  return (
    <>
      <Navbar />
      <Home />
      <SchoolSection />
      <HigherSecondary />
      <EngineeringSection />
      <TrainingSection />
      <Service />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
