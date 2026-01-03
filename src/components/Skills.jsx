import React from 'react';

const skillGroups = [
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
   {
    title: 'Backend',
    items: ['PHP', 'C', 'C++', 'MySQL', 'MERN Stack'],
  },
  {
    title: 'UI/UX & Tools',
    items: ['Figma', 'Wireframing', 'Responsive Design', 'Prototyping'],
  },
  {
    title: 'Styling & Layout',
    items: ['Tailwind CSS', 'Flexbox', 'CSS Grid', 'Animations'],
  },
  {
    title: 'Practices',
    items: ['Mobile-first Design', 'Reusable Components', 'Clean Code'],
  },
];

function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-16">
      <h2 className="text-center text-2xl font-semibold">
        Tech <span className="text-primary">Skills</span>
      </h2>
      <p className="mt-1 text-center text-xs uppercase tracking-[0.2em] text-slate-500">
        Tools that power the work
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="group rounded-2xl border border-slate-200 bg-white/80 p-4 text-sm shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-lg dark:border-slate-700 dark:bg-slate-900/80"
          >
            <p className="mb-2 font-semibold text-slate-900 dark:text-slate-100">
              {group.title}
            </p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
              {group.items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
