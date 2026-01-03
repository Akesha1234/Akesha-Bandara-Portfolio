import React from 'react';

const projects = [
  {
    title: 'Street Dog Shelter Management System',
    type: 'Full-Stack • MERN',
    description:
      'A full-stack web application for managing street dog shelters, built with React, Node.js, Express, and MongoDB.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/Akesha1234/StreetToSweet',
    live: '',
    image: '/assets/projects/StreetToSweet.mp4',
    isVideo: true,
  },
  {
    title: 'Travel Booking App',
    type: 'UI/UX • Mobile App',
    description:
      'A concept travel mobile app inspired by modern Figma mobile travel designs, focusing on clean cards, gradients, and smooth hover effects.',
    tech: ['Figma'],
    github: 'https://github.com/Akesha1234/Travel-Booking-App.git',
    live: '',
    image: '/assets/projects/travel-explorer-ui.png',
  },
  {
  title: "3D Donut Swipe Animation",
  type: "UI/UX Design • Prototyping",
  description:
    "An interactive 3D donut swipe animation designed in Figma, focusing on smooth gesture-based interactions, micro-animations, and immersive motion-driven user experience.",
  tech: ["Figma", "Auto Animate", "Prototyping", "UI/UX", "Motion Design"],
  github: "https://github.com/Akesha1234/3D-Donut-Swipe-Animation-UI-UX-Design-.git",
  live: "",
  image: "/assets/projects/Donut.mp4",
  isVideo: true,
},
  {
    title: 'Laundry Management Website',
    type: 'Frontend • Backend',
    description:
      'A concept Laundry Management Website inspired by modern designs, focusing on clean UI.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/Akesha1234/laundry-management-website.git',
    live: '',
    image: '/assets/projects/laundry-management-software.png',
  },
  {
  title: "Event Planning System",
  type: 'Frontend • Backend',
  description:
    "A web-based Event Planning System designed to manage event creation, scheduling, and coordination efficiently. The system allows users to plan events, manage details, and streamline workflows through an intuitive interface and structured backend logic.",
  tech: ["HTML", "CSS", "JavaScript", "Java"],
  github: "https://github.com/Akesha1234/Event-Planning-Website.git",
  live: "",
  image: "/assets/projects/Event.mp4",
  isVideo: true,
},
 
  {
    title: 'Food Website UI/UX Design',
    type: 'UI/UX • Figma',
    description:
      'Designed a modern and visually engaging food website UI/UX for Fork & Flame, a restaurant brand using Figma.',
    tech: ['Figma'],
    github: 'https://github.com/Akesha1234/Food-Web-Design.git',
    live: '',
    image: '/assets/projects/food-website.png',
  },
  
  {
    title: 'Akesha Bandara Portfolio',
    type: 'Frontend • UI/UX',
    description:
      'Personal portfolio layout emphasizing responsive sections, smooth scrolling, and recruiter-friendly project cards.',
    tech: ['React', 'Tailwind CSS'],
    github: 'https://github.com/Akesha1234/Akesha-Bandara-Portfolio.git',
    live: '',
    image: '/assets/projects/portfolio-website.png',
  },
  {
    title: 'Habit Tracker Mobile App Development',
    type: 'Android App Development & UI/UX Design',
    description:
      'A habit tracker Android mobile application developed using Kotlin to help users build and maintain positive daily habits.',
    tech: ['Kotlin', 'Android Studio', 'UI/UX Design', 'Figma'],
    github: 'https://github.com/Akesha1234/Habit-Tracker.git',
    live: '',
    image: '/assets/projects/habittracker.jpg',
  },
  {
    title: 'Personal Portfolio Website',
    type: 'Frontend Web Development',
    description:
      'A responsive and visually clean personal portfolio website built to showcase projects, skills, and contact information with smooth animations.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'UI/UX'],
    github: 'https://github.com/Akesha1234/Personal-Protfolio-Website.git',
    live: '',
    image: '/assets/projects/video.mp4',
    isVideo: true,
  },
  {
  title: "3D Smoothie Swipe Animation",
  type: "UI/UX Design • Prototyping",
  description:
    "An interactive 3D smoothie swipe animation designed in Figma, focusing on smooth gesture-based interactions, micro-animations, and an immersive motion-driven user experience for a modern food & beverage interface.",
  tech: ["Figma", "Auto Animate", "Prototyping", "UI/UX", "Motion Design"],
  github: "https://github.com/Akesha1234/3D-Smoothie-Swipe-Animation.git",
  live: "",
  image: "/assets/projects/Smoothie.mp4",
  isVideo: true,
},
  {
  title: 'Travel Booking App Development',
  type: 'Android App with UI/UX Design',
  description: 
    'An Android mobile application developed in Android Studio based on the Travel Booking App UI/UX design. The app allows users to search and book flights, hotels, and plan their travel efficiently, with interactive screens and smooth navigation.',
  tech: ['Kotlin', 'Java', 'Android Studio', 'UI/UX Design', 'Figma'],
  github: 'https://github.com/Akesha1234/Travel-Booking-App-Development.git', 
  live: '', 
  image: '/assets/projects/travelbooking.png', 
},



  
  
  
];

function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16">
      <h2 className="text-center text-2xl font-semibold">
        Featured <span className="text-primary">Projects</span>
      </h2>

      <p className="mt-1 text-center text-xs uppercase tracking-[0.2em] text-slate-500">
        UI-focused and frontend experiments
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm transition hover:-translate-y-2 hover:border-primary hover:shadow-xl dark:border-slate-700 dark:bg-slate-900/90"
          >
            {/* MEDIA */}
            <div className="relative h-40 overflow-hidden bg-gradient-to-tr from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-700">
              {project.isVideo ? (
                <video
                  src={project.image}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </>
              )}
            </div>

            {/* CONTENT */}
            <div className="flex flex-1 flex-col p-4">
              {project.type && (
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  {project.type}
                </p>
              )}

              <h3 className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {project.title}
              </h3>

              <p className="mt-2 line-clamp-3 text-xs text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-3 text-xs">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary transition hover:text-primary-dark"
                >
                  View on GitHub ↗
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-slate-600 transition hover:text-primary dark:text-slate-300"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
