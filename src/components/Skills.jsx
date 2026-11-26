import BlurText from './reactbits/BlurText';
import { additionalSkills, skillBars } from '../data/portfolioData';

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto w-[92%] max-w-6xl border-t border-white/[0.06] py-20"
    >
      <div className="mb-12 text-center">
        <span className="mb-2 inline-block font-mono text-[11px] font-semibold tracking-[0.2em] text-violet-400 uppercase">
          My Skills
        </span>
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
          <BlurText text="Technologies I Master" delay={80} />
        </h2>
      </div>

      {/* 3-Column Progress Bar Grid matching template */}
      <div className="grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-3">
        {skillBars.map((skill) => (
          <div key={skill.name}>
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.05] text-[10px] font-bold text-violet-300">
                  {skill.icon ? (
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="h-4 w-4 object-contain"
                    />
                  ) : (
                    skill.tag
                  )}
                </div>
                <span className="text-sm font-semibold text-slate-200">
                  {skill.name}
                </span>
              </div>
              <span className="font-mono text-xs font-medium text-slate-400">
                {skill.level}%
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-400 shadow-[0_0_12px_rgba(139,92,246,0.5)]"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Additional CS & Engineering Foundations */}
      <div className="mt-12 flex flex-wrap justify-center gap-2">
        {additionalSkills.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-300 transition-colors hover:border-violet-400/50 hover:text-violet-300"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
