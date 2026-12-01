import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Github, Mail, MapPin, CheckCircle2, Layers, Cloud, Cpu, Briefcase } from 'lucide-react';
import { personalInfo } from '../../data/resumeData';
import { sounds } from '../../utils/sound';
import { Card3D } from '../ui/Card3D';

interface HeroSectionProps {
  onOpenProjects: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenProjects }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
      {/* Background ambient radial glow layers */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-[#FCE7F3]/70 via-[#FBCFE8]/30 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="hidden lg:block absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-gradient-to-bl from-[#DB2777]/15 via-[#FCE7F3]/40 to-transparent rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-12 lg:gap-14">
        {/* Main 2-Column Hero Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-14 items-center">
          
          {/* Left Column: Narrative & Professional Proposition */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            
            {/* Holographic Status Pill & Current Internship Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-4"
            >
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-pill shadow-sm border border-[#BE185D]/30 hover:border-[#BE185D]/60 transition-all cursor-default">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#BE185D] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#BE185D]" />
                </span>
                <span className="text-[11px] font-mono font-medium text-[#19111E]">
                  AVAILABLE FOR 2026/2027 ROLES
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" />
              </div>

              {/* Current Internship Pill */}
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#BE185D]/25 shadow-sm text-[11px] font-mono text-[#19111E] cursor-default">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-semibold text-[#BE185D]">Current:</span>
                <span>MERN Intern @ Krishtek Computers</span>
              </div>
            </motion.div>

            {/* Main Editorial Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mb-3"
            >
              <h1 className="text-4xl sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-extrabold tracking-tight text-[#19111E] leading-[1.05]">
                AFSANA <span className="bg-gradient-to-r from-[#BE185D] via-[#DB2777] to-[#9D174D] bg-clip-text text-transparent">KATHOON</span>
              </h1>
            </motion.div>

            {/* Balanced Professional Triad Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex items-center gap-2 mb-4"
            >
              <p className="text-base sm:text-lg md:text-xl text-[#19111E] font-sans font-semibold tracking-tight">
                MERN Stack Developer <span className="text-[#BE185D]">•</span> Salesforce Admin & Developer <span className="text-[#BE185D]">•</span> AI Systems
              </p>
            </motion.div>

            {/* Tagline / Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-sm sm:text-base text-[#665C6B] max-w-2xl mb-6 font-sans leading-relaxed"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Balanced Domain Capability Micro-Chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-8"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#FCE7F3]/70 text-[#BE185D] border border-[#BE185D]/20">
                <Layers className="w-3 h-3 text-[#BE185D]" />
                MERN Full-Stack
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#FCE7F3]/70 text-[#BE185D] border border-[#BE185D]/20">
                <Cloud className="w-3 h-3 text-[#BE185D]" />
                Salesforce Flows & Admin
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#FCE7F3]/70 text-[#BE185D] border border-[#BE185D]/20">
                <Cpu className="w-3 h-3 text-[#BE185D]" />
                AI Engineering & ML
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#FCE7F3]/70 text-[#BE185D] border border-[#BE185D]/20">
                <Sparkles className="w-3 h-3 text-[#BE185D]" />
                B.E. CSE • 8.16 CGPA
              </span>
            </motion.div>

            {/* Interactive Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-6"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  sounds.playClick();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                onMouseEnter={() => sounds.playHover()}
                className="flex items-center space-x-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-gradient-to-r from-[#BE185D] via-[#DB2777] to-[#9D174D] text-white font-semibold text-sm shadow-[0_10px_25px_rgba(190,24,93,0.35)] hover:shadow-[0_15px_35px_rgba(190,24,93,0.5)] hover:scale-[1.03] active:scale-[0.98] transition-all group"
              >
                <span>Explore Engineering Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => sounds.playHover()}
                onClick={() => sounds.playClick()}
                className="flex items-center space-x-2 px-5 sm:px-6 py-3.5 rounded-full glass-panel hover:bg-white text-[#19111E] font-semibold text-sm border border-[#BE185D]/30 hover:border-[#BE185D]/60 shadow-sm hover:shadow-md transition-all group"
              >
                <Github className="w-4 h-4 text-[#BE185D] group-hover:scale-110 transition-transform" />
                <span>GitHub Profile</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  sounds.playClick();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                onMouseEnter={() => sounds.playHover()}
                className="flex items-center space-x-2 px-5 sm:px-6 py-3.5 rounded-full glass-panel hover:bg-white text-[#19111E] font-semibold text-sm border border-[#BE185D]/30 hover:border-[#BE185D]/60 shadow-sm hover:shadow-md transition-all group"
              >
                <Mail className="w-4 h-4 text-[#BE185D] group-hover:scale-110 transition-transform" />
                <span>Get in Touch</span>
              </a>
            </motion.div>

            {/* Quick Location & Academic Affiliation Micro-Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center space-x-2 text-xs font-mono text-[#665C6B]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#BE185D]" />
              <span>Coimbatore, Tamil Nadu, India • Dr. N.G.P Institute of Technology</span>
            </motion.div>
          </div>

          {/* Right Column: Clean, Minimal, Naturally Integrated Executive Portrait */}
          <div className="lg:col-span-5 flex justify-center items-center relative order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[320px] sm:max-w-[350px]"
            >
              {/* Soft Ambient Radial Back-Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#BE185D]/20 via-[#DB2777]/15 to-[#FCE7F3]/50 rounded-3xl blur-2xl -z-10 opacity-70 animate-pulse-glow" />

              {/* Minimal 3D Interactive Card Frame (Reduced white border & no excess padding) */}
              <Card3D
                intensity={8}
                glowColor="rgba(190, 24, 93, 0.2)"
                className="p-1 sm:p-1.5 rounded-3xl bg-gradient-to-b from-white/90 via-white/70 to-[#FCE7F3]/40 border border-[#BE185D]/25 shadow-[0_15px_40px_-10px_rgba(190,24,93,0.2)] hover:shadow-[0_20px_48px_-10px_rgba(190,24,93,0.28)] transition-all duration-300 group"
              >
                {/* Image Container with Exact 566x750 Aspect Ratio (Zero black side bars) */}
                <div className="relative rounded-[1.35rem] overflow-hidden aspect-[566/750] w-full bg-[#FAF8FA]">
                  {/* Clean photograph preserving natural facial features */}
                  <img
                    src="./images/afsana-portrait.jpg"
                    alt="Afsana Kathoon A - MERN Stack Developer & Salesforce Engineer"
                    className="w-full h-full object-cover select-none transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="eager"
                  />

                  {/* Delicate Cinematic Bottom Vignette Gradient */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#140914]/85 via-[#140914]/30 to-transparent pointer-events-none" />

                  {/* In-Frame Clean Identity Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between z-10">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display font-bold text-white text-base sm:text-lg tracking-tight drop-shadow-sm">
                          Afsana Kathoon A
                        </span>
                        <CheckCircle2 className="w-4 h-4 text-[#F472B6]" />
                      </div>
                      <p className="text-[11px] font-mono text-white/80 tracking-wide">
                        MERN • Salesforce • AI
                      </p>
                    </div>

                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[10px] font-mono text-white font-medium">
                      <span>B.E. CSE</span>
                    </div>
                  </div>
                </div>

                {/* Floating Micro-Badge 1: Top Right (Full Stack & Salesforce) */}
                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  className="absolute -top-3 -right-2 sm:-right-3 px-3 py-1.5 rounded-full glass-panel shadow-sm border border-[#BE185D]/30 flex items-center space-x-1.5 backdrop-blur-xl bg-white/95 z-20"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" />
                  <span className="text-xs font-semibold text-[#19111E] tracking-tight">
                    Full-Stack & Salesforce
                  </span>
                </motion.div>

                {/* Floating Micro-Badge 2: Bottom Left (Active Internship Highlight) */}
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.55 }}
                  className="absolute -bottom-3 -left-2 sm:-left-3 p-2.5 rounded-2xl glass-panel shadow-sm border border-[#BE185D]/30 flex items-center space-x-2 backdrop-blur-xl bg-white/95 z-20 max-w-[220px]"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#FCE7F3] flex items-center justify-center shrink-0">
                    <Briefcase className="w-3.5 h-3.5 text-[#BE185D]" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-[#19111E] font-display leading-tight">
                      MERN Intern
                    </div>
                    <div className="text-[10px] font-mono text-[#665C6B] leading-tight">
                      Krishtek • ReNote
                    </div>
                  </div>
                </motion.div>
              </Card3D>
            </motion.div>
          </div>
        </div>

        {/* Foundation Bento Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full"
        >
          {personalInfo.stats.map((st, i) => (
            <Card3D
              key={i}
              intensity={8}
              className="p-4 sm:p-5 glass-panel bg-white/80 hover:bg-white border-[#BE185D]/20 transition-all text-center"
            >
              <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#BE185D] tracking-tight mb-0.5">
                {st.value}
              </div>
              <div className="text-xs font-semibold text-[#19111E] mb-0.5">
                {st.label}
              </div>
              <div className="text-[10px] font-mono text-[#665C6B] uppercase tracking-wider">
                {st.unit}
              </div>
            </Card3D>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
