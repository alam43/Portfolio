import { ArrowUpRight, Download } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import ShinyText from './reactbits/ShinyText';
import TiltedCard from './reactbits/TiltedCard';
import Magnet from './reactbits/Magnet';
import { heroTechBadges, profileData } from '../data/portfolioData';

export default function Hero({ onDownloadCv }) {
  return (
    <section
      id="home"
      className="mx-auto grid w-[92%] max-w-6xl grid-cols-1 items-center gap-12 pb-16 pt-12 lg:grid-cols-12 lg:pb-24 lg:pt-16"
    >
      {/* Left Content */}
      <div className="lg:col-span-6">
        <div className="mb-5 inline-flex items-center rounded-md border border-violet-500/30 bg-violet-500/10 px-3 py-1">
          <ShinyText
            text={profileData.badge}
            speed={4}
            className="font-mono text-[11px] font-semibold tracking-wider !text-violet-300"
          />
        </div>

        <h1 className="mb-4 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[52px]">
          <span className="block">
            {profileData.headlineLine1Prefix}{' '}
            <span className="text-violet-400">
              <BlurText text={profileData.headlineName} delay={90} />
            </span>
          </span>
          <span className="mt-1 block">
            <BlurText text={profileData.headlineLine2} delay={75} />
          </span>
        </h1>

        <p className="mb-7 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base">
          {profileData.heroBio}
        </p>

        {/* CTA Buttons matching template */}
        <div className="mb-10 flex flex-wrap items-center gap-3.5">
          <Magnet padding={35} magnetStrength={4}>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <span>View My Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Magnet>

          <Magnet padding={35} magnetStrength={5}>
            <button
              type="button"
              onClick={onDownloadCv}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition-all hover:-translate-y-0.5 hover:border-violet-400/60 hover:text-white"
            >
              <span>Download CV</span>
              <Download className="h-4 w-4" />
            </button>
          </Magnet>
        </div>

        {/* Technologies Row */}
        <div>
          <p className="mb-3 font-mono text-[10px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
            Technologies I Work With
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {heroTechBadges.map((tech) => (
              <div
                key={tech.label}
                title={tech.label}
                className={`flex h-8 w-8 items-center justify-center rounded-md border border-white/10 text-[11px] font-bold transition-transform hover:-translate-y-0.5 ${
                  tech.icon ? 'bg-white/[0.06] p-1.5' : `${tech.bg} ${tech.text}`
                }`}
              >
                {tech.icon ? (
                  <img
                    src={tech.icon}
                    alt={tech.label}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  tech.short
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Visual — Violet Circle + Centered Portrait + Floating Code Snippet Card */}
      <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
        <TiltedCard className="relative w-full max-w-[440px]" rotateAmplitude={7}>
          <div className="relative flex min-h-[370px] items-center justify-center">
            {/* Dot Matrix Pattern top-right */}
            <div
              className="pointer-events-none absolute right-6 top-4 grid grid-cols-5 gap-2 opacity-30"
              aria-hidden="true"
            >
              {Array.from({ length: 20 }).map((_, idx) => (
                <span key={idx} className="h-1 w-1 rounded-full bg-violet-300" />
              ))}
            </div>

            {/* Glowing Violet Circle with Centered Portrait */}
            <div className="relative z-10 flex h-[290px] w-[290px] items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-700 shadow-[0_0_90px_rgba(124,58,237,0.45)] ring-2 ring-violet-400/30 sm:h-[320px] sm:w-[320px]">
              <img
                src={profileData.portraitSrc}
                alt={profileData.fullName}
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Floating </> Code Card overlapping bottom-right */}
            <div className="absolute -bottom-2 right-0 z-20 w-[240px] rounded-xl border border-white/15 bg-[#0e0f1c]/95 p-3.5 shadow-2xl backdrop-blur-xl sm:-right-3 sm:w-[260px]">
              <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-mono text-[10px] font-medium text-slate-400">
                  &lt;/&gt; Code
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <pre className="overflow-hidden font-mono text-[10.5px] leading-relaxed text-slate-300">
                <code>
                  <span className="text-violet-400">const</span>{' '}
                  <span className="text-sky-300">developer</span> = {'{\n'}
                  {'  '}name:{' '}
                  <span className="text-amber-300">
                    &quot;{profileData.codeSnippet.name}&quot;
                  </span>
                  ,{'\n'}
                  {'  '}skills: [
                  <span className="text-emerald-300">&quot;Java&quot;</span>,{' '}
                  <span className="text-emerald-300">&quot;JS&quot;</span>,{' '}
                  <span className="text-emerald-300">&quot;React&quot;</span>],
                  {'\n'}
                  {'  '}passion:{' '}
                  <span className="text-amber-300">&quot;Scalable apps&quot;</span>
                  {'\n}'}
                </code>
              </pre>
            </div>
          </div>
        </TiltedCard>
      </div>
    </section>
  );
}
