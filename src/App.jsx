import React, { useEffect, useState } from 'react';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
  const [theme, setTheme] = useState(
    () =>
      window.localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'),
  );

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      {/* Floating theme toggle */}
      <ThemeToggle theme={theme} setTheme={setTheme} />

      {/* Main container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Navbar />
        <Hero />
        <About data-aos="fade-up" data-aos-duration="1000" />
        <Skills data-aos="fade-up" data-aos-delay="100" data-aos-duration="1000" />
        <Projects data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000" />
        <Contact data-aos="fade-up" data-aos-delay="300" data-aos-duration="1000" />
        <Footer />
      </div>
    </div>
  );
}

export default App;
