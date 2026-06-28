import React, { useState, useEffect } from 'react';
import { Download, FileText, ArrowRight, MapPin, Briefcase, Sparkles, Terminal as TerminalIcon } from 'lucide-react';

const specialties = [
  "Senior Mobile App Developer",
  "Spring Boot Backend Developer",
  "Flutter Specialist",
  "Scalable Systems Architect"
];

export default function Hero({ personalInfo }) {
  const [specialtyIndex, setSpecialtyIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentSpecialty = specialties[specialtyIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && displayedText === currentSpecialty) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setSpecialtyIndex((prev) => (prev + 1) % specialties.length);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? currentSpecialty.substring(0, displayedText.length - 1)
            : currentSpecialty.substring(0, displayedText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, specialtyIndex]);

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center bg-grid-pattern overflow-hidden">
      {/* Background Decorative Neon Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-brand-purple/20 rounded-full blur-[100px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 bg-brand-blue/15 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Text Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-xs font-semibold text-brand-purple tracking-wide animate-float">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open to Relocate to UAE</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-white">
            Hi, I'm <span className="bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent animate-shine">Alaa Awad</span>
          </h1>

          <div className="h-8 sm:h-10 flex items-center">
            <h2 className="font-display font-semibold text-lg sm:text-2xl text-slate-300">
              <span className="text-brand-blue font-mono">&gt; </span>
              {displayedText}
              <span className="w-1.5 h-6 ml-1 bg-brand-purple inline-block animate-pulse" />
            </h2>
          </div>

          <p className="max-w-2xl text-slate-400 text-sm sm:text-base leading-relaxed">
            {personalInfo.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-1.5 bg-slate-900/60 px-3.5 py-2 rounded-xl border border-white/5">
              <MapPin className="w-4 h-4 text-brand-blue" />
              <span>{personalInfo.location}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-900/60 px-3.5 py-2 rounded-xl border border-white/5">
              <Briefcase className="w-4 h-4 text-brand-purple" />
              <span>6+ Years Professional Experience</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-purple to-brand-blue hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] border border-white/10 active:scale-95"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/alaa_cv_syria.pdf"
              download="Alaa_Awad_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-300 bg-slate-800/40 hover:bg-slate-800/80 border border-white/5 hover:border-slate-700 hover:text-white active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Coding Terminal Card Column */}
        <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
          <div className="w-full max-w-md glassmorphism rounded-2xl overflow-hidden shadow-2xl border border-white/10 hover:border-brand-purple/30 transition-all duration-500 hover:shadow-[0_0_35px_rgba(139,92,246,0.15)] animate-float">
            {/* Terminal Window Header */}
            <div className="bg-slate-950/80 px-4 py-3 flex items-center justify-between border-b border-white/5">
              <div className="flex gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3.5 h-3.5 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                <TerminalIcon className="w-3.5 h-3.5 text-slate-500" />
                developer.json
              </span>
              <span className="w-8" />
            </div>

            {/* Terminal Window Body */}
            <div className="p-6 bg-slate-950/40 font-mono text-xs sm:text-sm text-slate-300 space-y-4 text-left overflow-x-auto">
              <div>
                <span className="text-brand-purple font-semibold">const</span> developer = &#123;
              </div>
              <div className="pl-4">
                <span className="text-brand-blue">name</span>: <span className="text-amber-300">"Alaa Awad"</span>,
              </div>
              <div className="pl-4">
                <span className="text-brand-blue">role</span>: <span className="text-amber-300">"Senior Mobile Developer"</span>,
              </div>
              <div className="pl-4">
                <span className="text-brand-blue">skills</span>: [
                <span className="text-brand-purple">"Flutter"</span>, 
                <span className="text-brand-purple">"Dart"</span>, 
                <span className="text-brand-purple">"Spring Boot"</span>, 
                <span className="text-brand-purple">"Java"</span>
                ],
              </div>
              <div className="pl-4">
                <span className="text-brand-blue">experience</span>: <span className="text-emerald-400">"6+ Years"</span>,
              </div>
              <div className="pl-4">
                <span className="text-brand-blue">database</span>: <span className="text-amber-300">"Oracle & SQL"</span>,
              </div>
              <div className="pl-4">
                <span className="text-brand-blue">openToRelocate</span>: <span className="text-emerald-400">true</span>,
              </div>
              <div className="pl-4">
                <span className="text-brand-blue">motto</span>: <span className="text-amber-300">"Scalable code, pixel perfection"</span>
              </div>
              <div>&#125;;</div>
              
              <div className="pt-2 border-t border-white/5 text-slate-500 text-xs">
                <span>// Click terminal to run profile.sh</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
