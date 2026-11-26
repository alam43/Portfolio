import { useState } from 'react';
import { Code2, ArrowUpRight, Menu, X } from 'lucide-react';
import Magnet from './reactbits/Magnet';
import { navLinks, profileData } from '../data/portfolioData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#080811]/85 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-[74px] w-[92%] max-w-6xl items-center justify-between gap-6"
        aria-label="Primary navigation"
      >
        {/* Template-style </> Logo */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-600/30">
            <Code2 className="h-4 w-4" />
          </span>
          <span>{profileData.brandName}</span>
        </a>

        {/* Centered Nav Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link, idx) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`group relative text-sm font-medium transition-colors ${
                  idx === 0
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-violet-500 transition-all duration-300 ${
                    idx === 0 ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Right Hire Me CTA */}
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <Magnet padding={30} magnetStrength={4}>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnet>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0c0c18] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
