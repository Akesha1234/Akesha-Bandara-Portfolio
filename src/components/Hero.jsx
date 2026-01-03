import React from 'react';

const HERO_LINKS = {
  github: 'https://github.com/Akesha1234',
  linkedin: 'https://www.linkedin.com/in/akesha-bandara-89843131a/',
  email: 'mailto:akeshab116@gmail.com',
  resume: '/assets/resume/Akesha_Dulmini_Bandara_Resume.pdf',
  // Put the resume PDF at: public/assets/resume/Akesha_Dulmini_Bandara_Resume.pdf
};

function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen flex-col items-center justify-center gap-12 py-10 sm:py-16 lg:flex-row"
    >
      {/* Left side text */}
      <div className="flex-1 space-y-6">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
          Frontend • UI/UX • React
        </p>

        <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
          Hi, I'm <span className="text-primary">Akesha Dulmini Bandara</span>.
          <br />
          Building clean, modern web interfaces.
        </h1>

        <p className="max-w-xl text-sm text-slate-600 dark:text-slate-300">
          An enthusiastic SLIIT undergraduate who loves creating simple,
          responsive, and user-friendly UIs with React and modern JavaScript.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-white shadow-md transition hover:-translate-y-0.5 hover:bg-primary-dark"
          >
            View Projects
          </a>
          <a
            href={HERO_LINKS.resume}
            download
            className="flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2 text-sm font-medium transition hover:border-primary hover:text-primary dark:border-slate-600"
          >
            Download Resume
            {/* Download icon */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="currentColor"
            >
              <path d="M12 3a1 1 0 0 1 1 1v8.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 1.4-1.42L11 12.59V4a1 1 0 0 1 1-1Zm-7 14a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1Z" />
            </svg>
          </a>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-4 text-sm">
          <a
            href={HERO_LINKS.github}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-600 dark:text-slate-200"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            {/* GitHub icon */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="currentColor"
            >
              <path d="M12 1.5C6.21 1.5 1.5 6.21 1.5 12c0 4.65 3.02 8.59 7.22 9.98.53.09.73-.23.73-.51 0-.25-.01-1.09-.02-1.98-2.94.64-3.56-1.26-3.56-1.26-.48-1.2-1.17-1.52-1.17-1.52-.96-.66.07-.65.07-.65 1.06.07 1.62 1.09 1.62 1.09.94 1.61 2.47 1.15 3.07.88.09-.68.37-1.15.67-1.42-2.35-.27-4.83-1.18-4.83-5.25 0-1.16.41-2.11 1.09-2.85-.11-.27-.47-1.37.1-2.85 0 0 .88-.28 2.9 1.09a10.1 10.1 0 0 1 2.64-.36c.9 0 1.81.12 2.64.36 2.02-1.37 2.9-1.09 2.9-1.09.57 1.48.21 2.58.1 2.85.68.74 1.09 1.69 1.09 2.85 0 4.08-2.49 4.97-4.86 5.23.38.33.72.98.72 1.98 0 1.43-.01 2.58-.01 2.94 0 .29.19.62.74.51A10.52 10.52 0 0 0 22.5 12c0-5.79-4.71-10.5-10.5-10.5Z" />
            </svg>
          </a>

          <a
            href={HERO_LINKS.linkedin}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-600 dark:text-slate-200"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            {/* LinkedIn icon */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="currentColor"
            >
              <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8.25h4.96V24H.5V8.25ZM8.74 8.25H13.5v2.14h.06c.66-1.25 2.29-2.57 4.71-2.57 5.03 0 5.96 3.31 5.96 7.62V24h-4.96v-7.35c0-1.75-.03-4-2.44-4-2.44 0-2.82 1.9-2.82 3.86V24H8.74V8.25Z" />
            </svg>
          </a>

          <a
            href={HERO_LINKS.email}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-600 dark:text-slate-200"
            aria-label="Email"
          >
            {/* Email icon */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="currentColor"
            >
              <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v.01L12 13l8-6.99V6H4Zm0 12h16V9.25l-7.37 5.75a1.5 1.5 0 0 1-1.86 0L4 9.25V18Z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Right side 3D card with image */}
      <div className="flex-1">
        <div className="relative mx-auto h-72 w-72 max-w-sm">
          {/* glowing 3D background */}
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary via-accent to-primary-soft opacity-60 blur-3xl" />

          {/* main card */}
          <div className="relative h-full w-full origin-center rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-2xl shadow-primary/30 backdrop-blur-md transition-transform duration-500 hover:-rotate-2 hover:scale-[1.03] dark:border-slate-700 dark:bg-slate-900/90">
            {/* Place the photo file in: public/assets/images/akesha-profile.jpg */}
            <div className="h-3/4 overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-700">
              <img
                src="/assets/images/akesha-profile.jpg"
                alt="Akesha Dulmini Bandara portrait"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-3 space-y-1 text-xs">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                Frontend Developer · UI/UX Enthusiast
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Focused on simple, clear interfaces that look good on any
                screen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
