import { GraduationCap, Award, Users, ExternalLink, ShieldCheck, Download } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import BlurText from './reactbits/BlurText';
import { certifications, education, profileData, volunteering } from '../data/portfolioData';

export default function Resume({ onDownloadCv }) {
  return (
    <section
      id="resume"
      className="mx-auto w-[92%] max-w-6xl border-t border-white/[0.06] py-20"
    >
      <div className="mb-12 text-center">
        <span className="mb-2 inline-block font-mono text-[11px] font-semibold tracking-[0.2em] text-violet-400 uppercase">
          Credentials &amp; Experience
        </span>
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
          <BlurText text="Education, Certifications & Leadership" delay={75} />
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Education */}
        <div className="space-y-4">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400 ring-1 ring-violet-500/30">
              <GraduationCap className="h-4 w-4" />
            </span>
            <h3 className="font-display text-xl font-bold text-white">
              My Education
            </h3>
          </div>

          {education.map((edu) => (
            <SpotlightCard key={edu.id} className="p-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-violet-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-violet-300">
                  {edu.period}
                </span>
                <span className="font-mono text-[11px] font-semibold text-emerald-400">
                  {edu.status}
                </span>
              </div>

              <h4 className="font-display text-base font-bold text-white">
                {edu.degree}
              </h4>
              <p className="text-sm font-medium text-slate-300">
                {edu.institution}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span>{edu.location}</span>
                <a
                  href={edu.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-violet-400 hover:underline"
                >
                  <span>{edu.websiteLabel}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Certifications & Volunteering */}
        <div className="space-y-6">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400 ring-1 ring-violet-500/30">
                <Award className="h-4 w-4" />
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                Certifications
              </h3>
            </div>

            {certifications.map((cert) => (
              <SpotlightCard key={cert.id} className="p-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-300">
                    {cert.issuer}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {cert.date}
                  </span>
                </div>
                <h4 className="mb-1.5 font-display text-base font-bold text-white">
                  {cert.title}
                </h4>
                <p className="mb-3 text-xs leading-relaxed text-slate-400">
                  {cert.description}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{cert.credential}</span>
                </span>
              </SpotlightCard>
            ))}
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400 ring-1 ring-violet-500/30">
                <Users className="h-4 w-4" />
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                Volunteering Experience
              </h3>
            </div>

            {volunteering.map((vol) => (
              <SpotlightCard key={vol.id} className="p-5">
                <h4 className="mb-1 font-display text-base font-bold text-white">
                  {vol.role}
                </h4>
                <p className="mb-2 text-xs font-semibold text-violet-300">
                  {vol.organization}
                </p>
                <p className="mb-3 text-xs leading-relaxed text-slate-400">
                  {vol.description}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {vol.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-violet-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {vol.website && (
                    <a
                      href={vol.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-violet-400 hover:underline"
                    >
                      <span>Club Site</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onDownloadCv}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110"
        >
          <Download className="h-4 w-4" />
          <span>Download CV (PDF)</span>
        </button>

        <a
          href={profileData.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-slate-200 transition-all hover:border-violet-400/60 hover:text-white"
        >
          <span>View CV PDF</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
