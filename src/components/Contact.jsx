import { useState } from 'react';
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Quote,
  Copy,
  X,
  Send,
  Github,
  Linkedin,
  Phone,
  MessageCircle,
} from 'lucide-react';
import Magnet from './reactbits/Magnet';
import { profileData, socialLinks } from '../data/portfolioData';

export default function Contact({ onCopyEmail, onNotify }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      onNotify('Please fill out your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    onNotify('Opening your email client to send the message!');
    setForm({ name: '', email: '', message: '' });
    setModalOpen(false);
  };

  return (
    <footer
      id="contact"
      className="mx-auto w-[92%] max-w-6xl border-t border-white/[0.06] pb-10 pt-16"
    >
      {/* 3-Column Footer Layout matching template */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left: Let's Work Together */}
        <div className="lg:col-span-4">
          <span className="mb-2 inline-block font-mono text-[10px] font-semibold tracking-[0.2em] text-violet-400 uppercase">
            Let&apos;s Work Together
          </span>
          <h2 className="mb-3 font-display text-2xl font-extrabold text-white">
            Have a project in mind?
          </h2>
          <p className="mb-6 text-xs leading-relaxed text-slate-400">
            I&apos;m open to discussing software development projects, internships, and collaborative opportunities. ({profileData.availability})
          </p>

          <Magnet padding={30} magnetStrength={4}>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </Magnet>
        </div>

        {/* Middle: Highlight / Focus Card matching template quote box */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/[0.08] bg-[#10101e]/90 p-6">
            <div className="flex items-start gap-3">
              <Quote className="mt-0.5 h-6 w-6 shrink-0 text-violet-400" />
              <div>
                <p className="mb-4 text-xs leading-relaxed text-slate-300">
                  Focused on clean Object-Oriented design, modular JavaScript, and responsive UI engineering—combining academic rigor in Software Development with hands-on execution across web apps, AI fairness dashboards, and AWS cloud foundations.
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={profileData.aboutPhotoSrc}
                    alt={profileData.fullName}
                    className="h-9 w-9 rounded-full border border-violet-500/40 bg-violet-950/60 object-cover object-[71%_top]"
                  />
                  <div>
                    <p className="text-xs font-bold text-white">
                      {profileData.fullName}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      BSc in CSE • Daffodil International University
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Follow Me & Direct Contact */}
        <div className="lg:col-span-3">
          <p className="mb-4 font-mono text-[10px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
            Follow Me
          </p>

          <div className="mb-5 flex items-center gap-2.5">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                onClick={
                  social.external
                    ? undefined
                    : (e) => {
                        e.preventDefault();
                        setModalOpen(true);
                      }
                }
                aria-label={social.name}
                title={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition-all hover:-translate-y-0.5 hover:border-violet-400/60 hover:text-white"
              >
                {social.isGithub ? (
                  <Github className="h-4 w-4" />
                ) : social.isLinkedin ? (
                  <Linkedin className="h-4 w-4" />
                ) : (
                  <img src={social.icon} alt={social.name} className="h-4 w-4" />
                )}
              </a>
            ))}
          </div>

          <div className="space-y-2.5 text-xs text-slate-300">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-violet-300"
            >
              <Github className="h-3.5 w-3.5 shrink-0 text-violet-400" />
              <span>{profileData.githubHandle}</span>
            </a>

            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-violet-400" />
              <a
                href={`mailto:${profileData.email}`}
                className="truncate hover:text-violet-300"
              >
                {profileData.email}
              </a>
              <button
                type="button"
                onClick={() => onCopyEmail(profileData.email)}
                aria-label="Copy email"
                className="cursor-pointer text-slate-500 hover:text-violet-300"
              >
                <Copy className="h-3 w-3" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-violet-400" />
              <a
                href={`tel:${profileData.phoneRaw}`}
                className="hover:text-violet-300"
              >
                {profileData.phone}
              </a>
              <a
                href={profileData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp"
                className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400 hover:bg-emerald-500/25"
              >
                <MessageCircle className="h-3 w-3" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-slate-400">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-violet-400" />
              <span>{profileData.currentCity}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-[11px] text-slate-500 sm:flex-row">
        <p>&copy; 2026 {profileData.fullName}. All rights reserved.</p>
        <p>Built with React, Tailwind CSS &amp; React Bits</p>
      </div>

      {/* Interactive Contact Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#101122] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close contact form"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:border-violet-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="mb-1 inline-block font-mono text-[10px] font-semibold tracking-widest text-violet-400 uppercase">
              Direct Message
            </span>
            <h3
              id="contact-modal-title"
              className="mb-5 font-display text-2xl font-bold text-white"
            >
              Let&apos;s Message Me
            </h3>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="modal-name"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080811] px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-email"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Your Email
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="e.g. john@example.com"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080811] px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="modal-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message..."
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080811] px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 hover:brightness-110"
              >
                <span>Send Message</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
}
