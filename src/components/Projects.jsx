import { useState } from 'react';
import {
  ArrowRight,
  X,
  CheckCircle2,
  Github,
  ExternalLink,
  MonitorPlay,
} from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import BlurText from './reactbits/BlurText';
import ProjectLivePreview from './ProjectLivePreview';
import { profileData, projects } from '../data/portfolioData';

function ProjectMockupPreview({ project }) {
  return (
    <div
      className={`relative h-44 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br ${project.previewTheme}`}
    >
      {project.thumbnail ? (
        <>
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10101e]/85 via-transparent to-[#080811]/45" />
        </>
      ) : null}

      <div className="relative z-10 flex items-center justify-between p-4 pb-0">
        <span className="inline-flex rounded-md bg-black/65 px-2 py-0.5 font-mono text-[11px] font-semibold text-white/95 backdrop-blur-sm">
          {project.number}
        </span>

        {project.liveUrl ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-950/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live Demo
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/30 bg-violet-950/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet-300 backdrop-blur-sm">
            Interactive Preview
          </span>
        )}
      </div>

      {/* Fallback Stylized UI wireframe mockup if no thumbnail screenshot */}
      {!project.thumbnail && (
        <div className="mx-4 mt-3 rounded-xl border border-white/10 bg-black/35 p-3 shadow-inner backdrop-blur-sm">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono text-[9px] text-slate-400">
              {project.category}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 space-y-1.5">
              <div className="h-2.5 w-3/4 rounded bg-violet-400/40" />
              <div className="h-2 w-full rounded bg-white/10" />
              <div className="h-2 w-5/6 rounded bg-white/10" />
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-2">
              <div className="h-2 w-2/3 rounded bg-indigo-400/50" />
              <div className="mt-2 h-5 rounded bg-gradient-to-r from-violet-500/60 to-indigo-500/60" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [page, setPage] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalTab, setModalTab] = useState('preview');

  const visibleProjects = showAll
    ? projects
    : page === 0
      ? projects.slice(0, 3)
      : projects.slice(1, 4);

  const openModal = (project, defaultTab = 'preview') => {
    setSelectedProject(project);
    setModalTab(defaultTab);
  };

  return (
    <section
      id="projects"
      className="mx-auto w-[92%] max-w-6xl border-t border-white/[0.06] py-20"
    >
      <div className="mb-12 text-center">
        <span className="mb-2 inline-block font-mono text-[11px] font-semibold tracking-[0.2em] text-violet-400 uppercase">
          Featured Projects
        </span>
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
          <BlurText text="Some of My Recent Work" delay={80} />
        </h2>
      </div>

      {/* 3-Card Row matching template */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {visibleProjects.map((project) => (
          <SpotlightCard
            key={project.id}
            className="group flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5 hover:border-violet-500/40"
          >
            <div>
              <ProjectMockupPreview project={project} />
              <div className="p-5 pb-3">
                <h3 className="mb-1.5 font-display text-lg font-bold text-white">
                  {project.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-400">
                  {project.shortDesc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-5 pb-5 pt-2">
              <div className="flex items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400 transition-colors hover:text-white"
                  title="GitHub Repository"
                >
                  <Github className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                  <span>Code</span>
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => openModal(project, 'preview')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-violet-400 transition-colors hover:text-violet-300"
              >
                <MonitorPlay className="h-3.5 w-3.5" />
                <span>Live Preview</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Template-style Carousel Dots + Show All + GitHub Link */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          {[0, 1].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setShowAll(false);
                setPage(idx);
              }}
              aria-label={`Show project set ${idx + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                !showAll && page === idx
                  ? 'w-6 bg-violet-500'
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="cursor-pointer font-mono text-[11px] font-medium text-slate-400 underline-offset-4 hover:text-violet-300 hover:underline"
        >
          {showAll ? 'Show 3' : `View all (${projects.length})`}
        </button>

        <span className="text-white/15" aria-hidden="true">|</span>

        <a
          href={profileData.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-violet-400 underline-offset-4 hover:text-violet-300 hover:underline"
        >
          <Github className="h-3.5 w-3.5" />
          <span>More on GitHub</span>
        </a>
      </div>

      {/* Project Live Preview & Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101122] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:border-violet-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="mb-2 inline-block rounded-md bg-violet-500/15 px-3 py-1 font-mono text-xs font-semibold text-violet-300">
              {selectedProject.number} • {selectedProject.role}
            </span>

            <h3
              id="project-modal-title"
              className="mb-2 pr-8 font-display text-2xl font-bold text-white"
            >
              {selectedProject.title}
            </h3>

            <p className="mb-5 text-sm leading-relaxed text-slate-300">
              {selectedProject.summary}
            </p>

            {/* Preview vs Case Study Tabs */}
            <div className="mb-5 flex items-center gap-2 border-b border-white/10 pb-3">
              <button
                type="button"
                onClick={() => setModalTab('preview')}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  modalTab === 'preview'
                    ? 'bg-violet-600 text-white'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Live Preview
              </button>
              <button
                type="button"
                onClick={() => setModalTab('details')}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  modalTab === 'details'
                    ? 'bg-violet-600 text-white'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Features &amp; Architecture
              </button>
            </div>

            {modalTab === 'preview' ? (
              <div className="mb-6">
                <ProjectLivePreview project={selectedProject} />
              </div>
            ) : (
              <div className="mb-6 space-y-3">
                {selectedProject.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-white">
                      <CheckCircle2 className="h-4 w-4 text-violet-400" />
                      <span>{item.label}</span>
                    </p>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25"
                  >
                    <span>Open Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-violet-600/25 transition-all hover:brightness-110"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>View Source on GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
