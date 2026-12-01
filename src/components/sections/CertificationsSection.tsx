import React from 'react';
import { motion } from 'framer-motion';
import { Award, Sparkles, CheckCircle2, ShieldCheck, Trophy, BookCheck, ExternalLink, Cloud, Zap } from 'lucide-react';
import { certificationsList, trailheadSummary } from '../../data/resumeData';
import { Card3D } from '../ui/Card3D';
import { sounds } from '../../utils/sound';

export const CertificationsSection: React.FC = () => {
  const getBadgeIcon = (type: string) => {
    switch (type) {
      case 'championship': return <Trophy className="w-5 h-5 text-amber-500" />;
      case 'certification': return <Award className="w-5 h-5 text-[#BE185D]" />;
      case 'assessment': return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      default: return <BookCheck className="w-5 h-5 text-purple-600" />;
    }
  };

  return (
    <section id="certifications" className="relative py-24 px-4 sm:px-6 lg:px-12 z-10">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#FCE7F3] text-[#BE185D] text-xs font-mono font-semibold mb-3 border border-[#BE185D]/25">
            <Sparkles className="w-3 h-3" />
            <span>05. HONORS, TRAILHEAD & CERTIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#19111E] tracking-tight mb-4">
            Validated by <span className="bg-gradient-to-r from-[#BE185D] via-[#DB2777] to-[#9D174D] bg-clip-text text-transparent">Industry Leaders</span>
          </h2>
          <p className="text-sm sm:text-base text-[#665C6B] max-w-2xl font-sans">
            Verified Salesforce Trailhead milestones, Agentforce AI workflows, enterprise software engineering courses, and technical assessments.
          </p>
        </div>

        {/* Dedicated Salesforce Trailhead Verified Profile Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <Card3D
            intensity={6}
            glowColor="rgba(190, 24, 93, 0.2)"
            className="p-6 sm:p-8 rounded-3xl glass-panel-elevated bg-white/95 border-[#BE185D]/30 shadow-glass"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#BE185D]/15">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#00A1E0]/10 border border-[#00A1E0]/30 flex items-center justify-center shrink-0 shadow-sm">
                  <Cloud className="w-7 h-7 text-[#00A1E0]" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-xl font-display font-bold text-[#19111E]">
                      Salesforce Trailblazer Profile
                    </h3>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] font-semibold border border-[#00A1E0]/20">
                      Verified Public Record
                    </span>
                  </div>
                  <p className="text-xs text-[#665C6B] font-mono">
                    ID: afsana03 • Rank: {trailheadSummary.rank} • Trailhead Community
                  </p>
                </div>
              </div>

              <a
                href={trailheadSummary.profileUrl}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => sounds.playHover()}
                onClick={() => sounds.playClick()}
                className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-full bg-[#00A1E0] hover:bg-[#0284C7] text-white font-semibold text-xs shadow-md transition-all group shrink-0"
              >
                <span>View Public Trailhead Profile</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            {/* Verified Trailhead Stats Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 my-6">
              <div className="p-3.5 rounded-2xl bg-[#FAF8FA] border border-[#BE185D]/15 text-center">
                <div className="text-xl sm:text-2xl font-display font-extrabold text-[#00A1E0]">
                  {trailheadSummary.rank}
                </div>
                <div className="text-[11px] font-mono font-semibold text-[#19111E]">Trailhead Rank</div>
                <div className="text-[9px] font-mono text-[#665C6B]">10+ Badges Tier</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF8FA] border border-[#BE185D]/15 text-center">
                <div className="text-xl sm:text-2xl font-display font-extrabold text-[#BE185D]">
                  {trailheadSummary.badgesCount}
                </div>
                <div className="text-[11px] font-mono font-semibold text-[#19111E]">Total Badges</div>
                <div className="text-[9px] font-mono text-[#665C6B]">Modules & Projects</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF8FA] border border-[#BE185D]/15 text-center">
                <div className="text-xl sm:text-2xl font-display font-extrabold text-[#9D174D]">
                  13.5k
                </div>
                <div className="text-[11px] font-mono font-semibold text-[#19111E]">Points Sum</div>
                <div className="text-[9px] font-mono text-[#665C6B]">13,500 Earned Pts</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF8FA] border border-[#BE185D]/15 text-center">
                <div className="text-xl sm:text-2xl font-display font-extrabold text-[#DB2777]">
                  {trailheadSummary.trailsCompleted}
                </div>
                <div className="text-[11px] font-mono font-semibold text-[#19111E]">Trails Finished</div>
                <div className="text-[9px] font-mono text-[#665C6B]">Completed Pathways</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF8FA] border border-[#BE185D]/15 text-center">
                <div className="text-xl sm:text-2xl font-display font-extrabold text-amber-600">
                  100%
                </div>
                <div className="text-[11px] font-mono font-semibold text-[#19111E]">Agentblazer L1</div>
                <div className="text-[9px] font-mono text-[#665C6B]">Champion 2026</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF8FA] border border-[#BE185D]/15 text-center">
                <div className="text-xl sm:text-2xl font-display font-extrabold text-[#665C6B]">
                  0
                </div>
                <div className="text-[11px] font-mono font-semibold text-[#19111E]">Superbadges</div>
                <div className="text-[9px] font-mono text-[#665C6B]">Next Milestone</div>
              </div>
            </div>

            {/* Key Verified Competencies Ribbon */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#BE185D]/15 text-xs">
              <div className="flex items-center gap-1.5 text-[#19111E] font-medium font-mono">
                <Zap className="w-3.5 h-3.5 text-[#BE185D]" />
                <span>Verified Milestones:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {trailheadSummary.keyModules.map((mod, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#FCE7F3] text-[#BE185D] border border-[#BE185D]/20 font-medium"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            {/* Official Certification Clarity Note */}
            <div className="mt-4 pt-3 border-t border-[#BE185D]/10 flex items-center justify-between text-[10px] font-mono text-[#665C6B]">
              <span>
                * Note: Trailhead badges represent interactive hands-on platform learning; formal proctored certifications (e.g., Salesforce Administrator) are tracked separately as credentials progress.
              </span>
            </div>
          </Card3D>
        </motion.div>

        {/* Certifications & Honors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsList.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card3D
                intensity={10}
                className="p-6 h-full glass-panel-elevated bg-white/90 border-[#BE185D]/25 shadow-glass flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-[#FCE7F3] flex items-center justify-center shadow-sm">
                      {getBadgeIcon(cert.badgeType)}
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8FA] text-[#665C6B] border border-[#BE185D]/15">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#19111E] mb-1 leading-snug">
                    {cert.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#BE185D] mb-3 font-mono">
                    {cert.issuer}
                  </div>

                  {cert.highlight && (
                    <div className="p-2.5 rounded-xl bg-[#FDF2F8] border border-[#BE185D]/20 text-xs text-[#19111E] mb-4 font-sans">
                      <span className="font-semibold text-[#BE185D]">Focus: </span>
                      {cert.highlight}
                    </div>
                  )}

                  {/* Skills Learned */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cert.skillsLearned.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF8FA] text-[#665C6B] border border-[#BE185D]/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#BE185D]/15 flex items-center justify-between text-[11px] font-mono text-[#665C6B]">
                  <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Credential Verified
                  </span>
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#BE185D] hover:underline flex items-center gap-1 font-semibold"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[#BE185D] capitalize font-semibold">{cert.badgeType}</span>
                  )}
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
