import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download, Send, Check } from 'lucide-react';

export default function Contact({ personalInfo }) {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      // Reset success status after a delay
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Neon Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Get In <span className="bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-brand-purple to-brand-blue mx-auto rounded-full shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
          <p className="text-slate-400 text-sm sm:text-base">
            Have an exciting opportunity, a project to build, or want to discuss joining your team in the UAE? Reach out now!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 flex flex-col space-y-8 text-left">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-2xl text-white">
                Contact Information
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Feel free to contact me via email, phone, or any of the social platforms below. I am open to remote contract work or full-time relocation opportunities.
              </p>
            </div>

            {/* Details Cards */}
            <div className="space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-brand-purple/30 group"
              >
                <div className="p-3 bg-brand-purple/10 rounded-xl text-brand-purple group-hover:bg-brand-purple/20 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Email Me</span>
                  <span className="text-sm sm:text-base text-slate-200 group-hover:text-white font-medium">{personalInfo.email}</span>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-brand-blue/30 group"
              >
                <div className="p-3 bg-brand-blue/10 rounded-xl text-brand-blue group-hover:bg-brand-blue/20 transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Call Me</span>
                  <span className="text-sm sm:text-base text-slate-200 group-hover:text-white font-medium">{personalInfo.phone}</span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/60 border border-white/5">
                <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Current Location</span>
                  <span className="text-sm sm:text-base text-slate-200 font-medium">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex items-center gap-4 pt-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-900 rounded-xl border border-white/5 hover:border-brand-purple/50 text-slate-300 hover:text-white transition-all shadow-md"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-900 rounded-xl border border-white/5 hover:border-brand-blue/50 text-slate-300 hover:text-white transition-all shadow-md"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-900 rounded-xl border border-white/5 hover:border-emerald-500/50 text-slate-300 hover:text-white transition-all shadow-md"
                aria-label="Dynamic CV Profile Link"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>

            <div className="pt-6">
              <a
                href="/alaa_cv_syria.pdf"
                download="Alaa_Awad_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-purple to-brand-blue hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] border border-white/10 active:scale-95 shadow-md"
              >
                <Download className="w-4.5 h-4.5" />
                <span>Download Offline PDF Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7 w-full">
            <div className="glassmorphism rounded-3xl p-6 sm:p-8 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="form-name" className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                      Your Name
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full bg-slate-950/50 text-white placeholder-slate-600 text-sm font-medium px-4 py-3.5 rounded-xl border border-white/5 focus:border-brand-purple/55 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="form-email" className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                      Email Address
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="w-full bg-slate-950/50 text-white placeholder-slate-600 text-sm font-medium px-4 py-3.5 rounded-xl border border-white/5 focus:border-brand-purple/55 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="form-subject" className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                    Subject
                    <span className="text-slate-500 font-normal"> (Optional)</span>
                  </label>
                  <input
                    id="form-subject"
                    type="text"
                    name="subject"
                    value={formState.subject}
                    onChange={handleInputChange}
                    placeholder="Project Inquiry / Job Opportunity"
                    className="w-full bg-slate-950/50 text-white placeholder-slate-600 text-sm font-medium px-4 py-3.5 rounded-xl border border-white/5 focus:border-brand-purple/55 outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="form-message" className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                    Message
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    required
                    rows="5"
                    value={formState.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project or offer..."
                    className="w-full bg-slate-950/50 text-white placeholder-slate-600 text-sm font-medium px-4 py-3.5 rounded-xl border border-white/5 focus:border-brand-purple/55 outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-sm transition-all duration-300 ${submitted
                      ? 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                      : 'bg-gradient-to-r from-brand-purple to-brand-blue text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] border border-white/10 active:scale-[0.99] disabled:opacity-70'
                    }`}
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  ) : submitted ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Message Sent Successfully!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Alaa Abd Ulraouf Awad. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with 💜 using React & Tailwind CSS
          </p>
        </div>

      </div>
    </section>
  );
}
