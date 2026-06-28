import React from 'react';
import { ExternalLink, ShieldCheck, Play, ArrowRight, Github } from 'lucide-react';

// Import local images to ensure Vite bundles them correctly
import posSystemImg from '../assets/images/pos_system.png';
import talktagAppImg from '../assets/images/talktag_app.png';
import mybillsAppImg from '../assets/images/mybills_app.png';
import liraAppImg from '../assets/images/lira_app.png';
import alkahalAppImg from '../assets/images/alkahal.png';
import LumièreAppImg from '../assets/images/Lumière.png';


const imageMap = {
  'pos_system.png': posSystemImg,
  'talktag_app.png': talktagAppImg,
  'mybills_app.png': mybillsAppImg,
  'lira_app.png': liraAppImg,
  'alkahal.png': alkahalAppImg,
  'Lumière.png': LumièreAppImg
};

export default function Projects({ projects }) {

  // Custom SVG Icons for Stores
  const WindowsIcon = () => (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M0 3.449L9.75 2.1v9.451H0V3.449zM0 12.45h9.75v9.45L0 20.551v-8.1zM10.8 1.95L24 0v11.55H10.8V1.95zM10.8 12.45H24v9.6l-13.2-1.95v-7.65z" />
    </svg>
  );

  const PlayStoreIcon = () => (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M5.002 1.002C4.305.976 3.738 1.488 3.528 2.05l10.963 10.963 3.659-3.66L5.002 1.002zM19.122 10.33l-2.972-1.722-3.659 3.66 3.66 3.66 2.97-1.72c1.077-.624 1.077-2.253 0-2.877zM2.512 2.98C2.5 3.125 2.5 3.272 2.5 3.42v17.16c0 .148 0 .295.012.44L13.48 11.02 2.512 2.98zM5.002 22.998l13.15-7.607-3.66-3.66L3.528 21.95c.21.562.777 1.074 1.474 1.048z" />
    </svg>
  );
  const WebIcon = () => (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
  );

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-blue/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Featured <span className="bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-brand-purple to-brand-blue mx-auto rounded-full shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
          <p className="text-slate-400 text-sm sm:text-base">
            Take a look at my major projects, which include cross-platform mobile apps published on the App Stores and a complex desktop-backend enterprise ecosystem.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group glassmorphism rounded-2xl overflow-hidden shadow-2xl flex flex-col hover:border-brand-purple/40 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Container with Zoom Effect */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-white/5">
                <img
                  src={imageMap[project.image]}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-60" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6 text-left">
                <div className="space-y-4">
                  {/* Title */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-brand-purple transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-900 text-slate-300 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4 border-t border-white/5">
                  {project.links.microsoft && (
                    <a
                      href={project.links.microsoft}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl text-slate-200 bg-slate-900 border border-white/5 hover:border-slate-600 hover:text-white"
                    >
                      <WindowsIcon />
                      <span>Microsoft Store</span>
                    </a>
                  )}

                  {project.links.playstore && (
                    <a
                      href={project.links.playstore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl text-slate-200 bg-slate-900 border border-white/5 hover:border-slate-600 hover:text-white"
                    >
                      <PlayStoreIcon />
                      <span>Google Play</span>
                    </a>
                  )}

                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl text-slate-400 bg-transparent hover:text-white"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.links.website && (
                    <a
                      href={project.links.playstore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl text-slate-200 bg-slate-900 border border-white/5 hover:border-slate-600 hover:text-white"
                    >
                      <WebIcon />
                      <span>website</span>
                    </a>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
