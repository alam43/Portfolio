import { useState } from 'react';
import { ExternalLink, Sliders, Calendar as CalendarIcon, Plus } from 'lucide-react';

function EquiGuardInteractivePreview() {
  const [threshold, setThreshold] = useState(65);
  const [activeTab, setActiveTab] = useState('Executive Overview');

  const disparateImpact = (0.72 + (threshold - 50) * 0.0045).toFixed(2);
  const accuracy = (93.4 - Math.max(0, threshold - 60) * 0.14).toFixed(1);
  const fairnessStatus = Number(disparateImpact) >= 0.8 ? 'Compliant (≥ 0.80)' : 'Needs Tuning';

  return (
    <div className="rounded-xl border border-white/10 bg-[#0a0b15] p-4 text-xs">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2 font-mono font-semibold text-violet-300">
          <Sliders className="h-3.5 w-3.5" />
          <span>EquiGuard AI — Interactive Audit Preview</span>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
            Number(disparateImpact) >= 0.8
              ? 'bg-emerald-500/15 text-emerald-400'
              : 'bg-amber-500/15 text-amber-300'
          }`}
        >
          {fairnessStatus}
        </span>
      </div>

      {/* Tabs */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {['Executive Overview', 'Bias Mitigation Studio', 'Compliance Logs'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
              activeTab === tab
                ? 'bg-violet-600 text-white'
                : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Metrics */}
      <div className="mb-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
          <p className="text-[10px] text-slate-400">Disparate Impact Ratio</p>
          <p className="mt-1 font-display text-lg font-bold text-violet-300">
            {disparateImpact}
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
          <p className="text-[10px] text-slate-400">Model Accuracy</p>
          <p className="mt-1 font-display text-lg font-bold text-emerald-400">
            {accuracy}%
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
          <p className="text-[10px] text-slate-400">Active View</p>
          <p className="mt-1 truncate font-semibold text-white">{activeTab}</p>
        </div>
      </div>

      {/* Fairness Slider Simulation */}
      <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="fairness-slider" className="font-medium text-slate-300">
            Fairness-vs-Accuracy Threshold Tuning
          </label>
          <span className="font-mono text-violet-300">{threshold}%</span>
        </div>
        <input
          id="fairness-slider"
          type="range"
          min={40}
          max={90}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          className="w-full accent-violet-500"
        />
      </div>
    </div>
  );
}

function CalendarInteractivePreview() {
  const [view, setView] = useState('Month');
  const [selectedDay, setSelectedDay] = useState(27);
  const [events, setEvents] = useState([
    { day: 15, title: 'AWS Cloud Badge' },
    { day: 27, title: 'Portfolio Launch' },
  ]);
  const [newTitle, setNewTitle] = useState('');

  const addEvent = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setEvents((prev) => [...prev, { day: selectedDay, title: newTitle.trim() }]);
    setNewTitle('');
  };

  const dayEvents = events.filter((ev) => ev.day === selectedDay);

  return (
    <div className="rounded-xl border border-white/10 bg-[#0a0b15] p-4 text-xs">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2 font-mono font-semibold text-emerald-300">
          <CalendarIcon className="h-3.5 w-3.5" />
          <span>Multi-View Calendar — Interactive Preview</span>
        </div>
        <div className="flex gap-1">
          {['Day', 'Week', 'Month', 'Year'].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`cursor-pointer rounded px-2 py-0.5 text-[10px] font-semibold ${
                view === v
                  ? 'bg-violet-600 text-white'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Mini Grid */}
      <div className="mb-3 grid grid-cols-7 gap-1.5 text-center">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <span key={i} className="font-mono text-[10px] text-slate-500">
            {d}
          </span>
        ))}
        {Array.from({ length: 14 }, (_, i) => i + 15).map((day) => {
          const hasEvent = events.some((ev) => ev.day === day);
          const isSelected = selectedDay === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`relative cursor-pointer rounded-md py-1.5 font-mono text-[11px] transition-colors ${
                isSelected
                  ? 'bg-violet-600 font-bold text-white'
                  : 'bg-white/[0.04] text-slate-300 hover:bg-white/10'
              }`}
            >
              {day}
              {hasEvent && (
                <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Quick Event Adder */}
      <form onSubmit={addEvent} className="mb-2 flex gap-2">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder={`Add event on Nov ${selectedDay}...`}
          className="flex-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
        />
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-violet-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:brightness-110"
        >
          <Plus className="h-3 w-3" />
          <span>Add</span>
        </button>
      </form>

      <div className="flex flex-wrap gap-1.5">
        {dayEvents.length > 0 ? (
          dayEvents.map((ev, idx) => (
            <span
              key={idx}
              className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-300"
            >
              Nov {ev.day}: {ev.title}
            </span>
          ))
        ) : (
          <span className="text-[11px] text-slate-500">
            View: {view} • No events on Nov {selectedDay}
          </span>
        )}
      </div>
    </div>
  );
}

export default function ProjectLivePreview({ project }) {
  if (project.liveUrl) {
    return (
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080912]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="max-w-[260px] truncate font-mono text-[11px] text-slate-300 sm:max-w-sm">
              {project.liveUrl}
            </span>
          </div>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md bg-violet-600/90 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-violet-500"
          >
            <span>Open Full Site</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <iframe
          src={project.liveUrl}
          title={`${project.title} Live Preview`}
          className="h-[340px] w-full bg-white"
          loading="lazy"
        />
      </div>
    );
  }

  if (project.id === 'equiguard-ai') {
    return <EquiGuardInteractivePreview />;
  }

  if (project.id === 'multi-view-calendar') {
    return <CalendarInteractivePreview />;
  }

  return null;
}
