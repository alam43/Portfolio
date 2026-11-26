import { GraduationCap, Code2, Award, Users, User, Sparkles } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import TiltedCard from './reactbits/TiltedCard';
import { aboutStats, profileData } from '../data/portfolioData';

const iconMap = {
  graduation: GraduationCap,
  code: Code2,
  award: Award,
  users: Users,
};

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto w-[92%] max-w-6xl border-t border-white/[0.06] py-20"
    >
      {/* Top 2-Column Row: Bio Left + Framed Photo Right */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Story */}
        <div className="lg:col-span-6">
          <span className="mb-3 inline-block rounded-md border border-violet-500/25 bg-violet-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-widest text-violet-300 uppercase">
            {profileData.aboutEyebrow}
          </span>

          <h2 className="mb-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            <BlurText text={profileData.aboutHeading} delay={75} />
          </h2>

          <p className="mb-5 text-sm leading-relaxed text-slate-400 sm:text-base">
            {profileData.aboutBio}
          </p>

          <div className="mb-7 grid grid-cols-1 gap-2.5 text-xs text-slate-400 sm:grid-cols-2">
            <div>
              <span className="text-slate-500">Name:</span>{' '}
              <span className="font-medium text-slate-200">{profileData.fullName}</span>
            </div>
            <div>
              <span className="text-slate-500">Address:</span>{' '}
              <span className="font-medium text-slate-200">{profileData.currentCity}</span>
            </div>
            <div>
              <span className="text-slate-500">Hometown:</span>{' '}
              <span className="font-medium text-slate-200">{profileData.location}</span>
            </div>
            <div>
              <span className="text-slate-500">DOB:</span>{' '}
              <span className="font-medium text-slate-200">{profileData.dob}</span>
            </div>
            <div>
              <span className="text-slate-500">Phone / WhatsApp:</span>{' '}
              <a
                href={`tel:${profileData.phoneRaw}`}
                className="font-medium text-slate-200 hover:text-violet-300"
              >
                {profileData.phone}
              </a>
            </div>
            <div>
              <span className="text-slate-500">Email:</span>{' '}
              <a
                href={`mailto:${profileData.email}`}
                className="font-medium text-violet-300 hover:underline"
              >
                {profileData.email}
              </a>
            </div>
          </div>

          <a
            href="#resume"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/60 hover:text-white"
          >
            <span>More About Me</span>
            <User className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Right Framed About Photo */}
        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <TiltedCard className="w-full max-w-[420px]" rotateAmplitude={6}>
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#10101e] p-2.5 shadow-[0_24px_60px_-15px_rgba(124,58,237,0.35)]">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_38%,rgba(139,92,246,0.32),rgba(15,16,32,0.95)_72%)]">
                <img
                  src={profileData.aboutPhotoSrc}
                  alt={profileData.fullName}
                  className="h-full w-full object-cover object-[71%_15%] drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080811]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-white/15 bg-[#0b0c18]/85 px-3.5 py-2 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                    <span>Software Development • CSE @ DIU</span>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
              </div>
            </div>
          </TiltedCard>
        </div>
      </div>

      {/* Bottom 4-Column Divided Stat Bar */}
      <div className="mt-12 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0f1c]/70 lg:grid-cols-4">
        {aboutStats.map((stat, idx) => {
          const Icon = iconMap[stat.icon] || Code2;
          const borderClasses = [
            idx < 3 ? 'lg:border-r lg:border-white/[0.07]' : '',
            idx % 2 === 0 ? 'border-r border-white/[0.07]' : '',
            idx < 2 ? 'border-b border-white/[0.07] lg:border-b-0' : '',
          ].join(' ');

          return (
            <div
              key={stat.id}
              className={`flex items-center gap-4 p-6 ${borderClasses}`}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/25 to-indigo-600/25 text-violet-400 ring-1 ring-violet-500/30">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-white">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-slate-400">
                  {stat.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
