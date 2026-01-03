import React from 'react';

function About() {
  return (
    <section id="about" className="py-12 sm:py-16">
      <h2 className="text-center text-2xl font-semibold">
        About <span className="text-primary">Me</span>
      </h2>
      <p className="mt-1 text-center text-xs uppercase tracking-[0.2em] text-slate-500">
        Frontend Developer | UI/UX Designer | React Learner
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            Akesha is a 2nd-year undergraduate at SLIIT, Sri Lanka, with a
            strong focus on frontend development, UI/UX design, and React-based
            interfaces.
          </p>
          <p>
            She enjoys turning ideas into interactive web experiences using
            HTML, CSS, JavaScript, and React while paying attention to
            responsiveness, accessibility, and visual detail.
          </p>
          <p>
            As a UI/UX enthusiast, she explores wireframing, user journeys, and
            modern design patterns, especially around travel and lifestyle app
            concepts in tools like Figma.
          </p>
          <p>
            She is motivated, curious, and actively looking for internship
            opportunities to contribute to real-world projects, collaborate with
            teams, and grow as a frontend engineer.
          </p>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white/80 p-5 text-sm shadow-md dark:border-slate-700 dark:bg-slate-900/80">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            Quick Highlights
          </p>
          <ul className="space-y-2 text-slate-700 dark:text-slate-300">
            <li>• BSc (Hons) in IT - SLIIT, 2nd year, 2nd semester completed.</li>
            <li>• Passion for crafting clean, modern, mobile-first UIs.</li>
            <li>• Comfortable with design-to-code from Figma layouts.</li>
            <li>• Actively seeking an internship in frontend/UI roles.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
