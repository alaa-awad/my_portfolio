import React from 'react';
import { Calendar, MapPin, Briefcase, Award } from 'lucide-react';

export default function Experience({ experience }) {
  return (
    <section id="experience" className="py-24 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Work <span className="bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-brand-purple to-brand-blue mx-auto rounded-full shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
          <p className="text-slate-400 text-sm sm:text-base">
            A chronological timeline of my professional journey as a software developer, demonstrating project ownership, tech stacks, and team collaboration.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line (hidden on very small screens, aligned left on medium+) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] timeline-line pointer-events-none -translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {experience.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index} 
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot Indicator */}
                  <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 flex items-center justify-center z-20">
                    <div className="w-8 h-8 rounded-full bg-slate-950 border-2 border-brand-purple flex items-center justify-center shadow-[0_0_12px_rgba(139,92,246,0.7)] group-hover:scale-110 transition-transform">
                      <Briefcase className="w-3.5 h-3.5 text-brand-blue" />
                    </div>
                  </div>

                  {/* Left Spacer / Card Column */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <div className="group glassmorphism rounded-2xl p-6 sm:p-8 hover:border-brand-purple/40 hover:-translate-y-1 transition-all duration-300 shadow-xl relative text-left">
                      {/* Left Border Glow (Active on card hover) */}
                      <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand-purple to-brand-blue rounded-l-2xl opacity-80 group-hover:shadow-[0_0_10px_rgba(139,92,246,0.6)]" />

                      {/* Header */}
                      <div className="space-y-3 mb-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display font-extrabold text-xl text-white group-hover:text-brand-purple transition-colors">
                            {exp.role}
                          </h3>
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple">
                            {exp.period}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                          <div className="flex items-center gap-1">
                            <Award className="w-3.5 h-3.5 text-brand-blue" />
                            <span className="text-slate-300 font-medium">{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-500" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Bullet Achievements */}
                      <ul className="space-y-3">
                        {exp.details.map((detail, dIndex) => (
                          <li key={dIndex} className="flex gap-2.5 items-start text-sm text-slate-400 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 mt-2" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Spacer for Desktop Alignment */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
