import React from 'react';
import resumeData from './data/data.json';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function App() {
  const { personalInfo, skills, experience, projects } = resumeData;

  return (
    <div className="min-h-screen bg-brand-dark text-slate-100 selection:bg-brand-purple/30 selection:text-white relative">
      {/* Global Navbar */}
      <Navbar personalInfo={personalInfo} />

      {/* Main Content Layout */}
      <main>
        {/* Hero Banner Section */}
        <Hero personalInfo={personalInfo} />

        {/* Technical Skills Section */}
        <Skills skills={skills} />

        {/* Projects Showcase Section */}
        <Projects projects={projects} />

        {/* Experience Timeline Section */}
        <Experience experience={experience} />

        {/* Contact Form & Footer Section */}
        <Contact personalInfo={personalInfo} />
      </main>
    </div>
  );
}

