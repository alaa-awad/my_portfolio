import React from 'react';
import { Smartphone, Server, Globe, Cpu, CheckCircle } from 'lucide-react';

export default function Skills({ skills }) {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'mobile':
        return <Smartphone className="w-6 h-6 text-brand-blue" />;
      case 'backend':
        return <Server className="w-6 h-6 text-brand-purple" />;
      case 'frontend':
        return <Globe className="w-6 h-6 text-emerald-400" />;
      case 'tools':
        return <Cpu className="w-6 h-6 text-amber-400" />;
      default:
        return <CheckCircle className="w-6 h-6 text-brand-purple" />;
    }
  };

  const getCategoryTitle = (category) => {
    switch (category) {
      case 'mobile':
        return 'Mobile App Development';
      case 'backend':
        return 'Backend Engineering';
      case 'frontend':
        return 'Frontend & Web Basics';
      case 'tools':
        return 'Payments & Dev Tools';
      default:
        return category;
    }
  };

  const categories = Object.keys(skills);

  return (
    <section id="skills" className="py-24 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            My Technical <span className="bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">Skills & Toolkit</span>
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-brand-purple to-brand-blue mx-auto rounded-full shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
          <p className="text-slate-400 text-sm sm:text-base">
            Classified technologies and frameworks I have worked with over my 6+ years of professional software engineering journey.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <div 
              key={category}
              className="glassmorphism rounded-2xl p-6 sm:p-8 hover:border-slate-700 transition-all duration-300 shadow-xl flex flex-col space-y-6"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-white/5">
                <div className="p-3 bg-slate-900/80 rounded-xl border border-white/5 shadow-md">
                  {getCategoryIcon(category)}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-white text-left">
                    {getCategoryTitle(category)}
                  </h3>
                  <p className="text-xs text-slate-500 text-left capitalize">
                    {skills[category].length} core technologies
                  </p>
                </div>
              </div>

              {/* Skills List */}
              <div className="space-y-6 flex-1">
                {skills[category].map((skill, index) => (
                  <div key={index} className="space-y-2 text-left">
                    {/* Skill Info */}
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-200">{skill.name}</span>
                      <span className="text-brand-blue font-mono">{skill.level}%</span>
                    </div>

                    {/* Skill Progress Bar */}
                    <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                      <div 
                        className={`h-full rounded-full bg-gradient-to-r ${
                          category === 'mobile' ? 'from-brand-blue to-cyan-400' :
                          category === 'backend' ? 'from-brand-purple to-pink-500' :
                          category === 'frontend' ? 'from-emerald-500 to-teal-400' :
                          'from-amber-500 to-orange-400'
                        }`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                    {/* Skill Sub-details */}
                    {skill.details && (
                      <p className="text-xs text-slate-500 leading-tight">
                        {skill.details}
                      </p>
                    )}
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
