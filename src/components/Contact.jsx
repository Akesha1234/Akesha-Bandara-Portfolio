import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create mailto link with pre-filled data
    const subject = `Portfolio Contact: ${formData.name}`;
    const body = `Hi Akesha,

Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}

Looking forward to hearing from you!`;

    const mailtoLink = `mailto:akeshab116@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open user's default email app
    window.location.href = mailtoLink;
    
    // clear form after opening email
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-12 sm:py-16">
      <h2 className="text-center text-2xl font-semibold">
        Contact <span className="text-primary">Me</span>
      </h2>
      <p className="mt-1 text-center text-xs uppercase tracking-[0.2em] text-slate-500">
        Let&apos;s build something together
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_minmax(0,1fr)]">
        {/* Email form */}
        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-5 text-sm shadow-md dark:border-slate-700 dark:bg-slate-900/80">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none transition focus:border-primary focus:ring focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none transition focus:border-primary focus:ring focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none transition focus:border-primary focus:ring focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Tell briefly how you&apos;d like to collaborate..."
            />
          </div>

          {/* Send button with icon */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-primary-dark"
          >
            Send Message
            {/* Paper plane icon */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="currentColor"
            >
              <path d="M3.4 20.6 20.3 12 3.4 3.4 3 10l9 2-9 2z" />
            </svg>
          </button>
        </form>

        {/* Direct contact */}
        <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Or reach me directly:
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-2">
              {/* Email icon */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 text-primary flex-shrink-0"
                fill="currentColor"
              >
                <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v.01L12 13l8-6.99V6H4Zm0 12h16V9.25l-7.37 5.75a1.5 1.5 0 0 1-1.86 0L4 9.25V18Z" />
              </svg>
              <a
                href="mailto:akeshab116@gmail.com"
                className="text-primary underline-offset-2 hover:underline"
              >
                akeshab116@gmail.com
              </a>
            </li>

            <li className="flex items-center gap-2">
              {/* GitHub icon */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 text-primary flex-shrink-0"
                fill="currentColor"
              >
                <path d="M12 1.5C6.21 1.5 1.5 6.21 1.5 12c0 4.65 3.02 8.59 7.22 9.98.53.09.73-.23.73-.51 0-.25-.01-1.09-.02-1.98-2.94.64-3.56-1.26-3.56-1.26-.48-1.2-1.17-1.52-1.17-1.52-.96-.66.07-.65.07-.65 1.06.07 1.62 1.09 1.62 1.09.94 1.61 2.47 1.15 3.07.88.09-.68.37-1.15.67-1.42-2.35-.27-4.83-1.18-4.83-5.25 0-1.16.41-2.11 1.09-2.85-.11-.27-.47-1.37.1-2.85 0 0 .88-.28 2.9 1.09a10.1 10.1 0 0 1 2.64-.36c.9 0 1.81.12 2.64.36 2.02-1.37 2.9-1.09 2.9-1.09.57 1.48.21 2.58.1 2.85.68.74 1.09 1.69 1.09 2.85 0 4.08-2.49 4.97-4.86 5.23.38.33.72.98.72 1.98 0 1.43-.01 2.58-.01 2.94 0 .29.19.62.74.51A10.52 10.52 0 0 0 22.5 12c0-5.79-4.71-10.5-10.5-10.5Z" />
              </svg>
              <a
                href="https://github.com/Akesha1234"
                className="text-primary underline-offset-2 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                github.com/Akesha1234
              </a>
            </li>

            <li className="flex items-center gap-2">
              {/* LinkedIn icon */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 text-primary flex-shrink-0"
                fill="currentColor"
              >
                <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8.25h4.96V24H.5V8.25ZM8.74 8.25H13.5v2.14h.06c.66-1.25 2.29-2.57 4.71-2.57 5.03 0 5.96 3.31 5.96 7.62V24h-4.96v-7.35c0-1.75-.03-4-2.44-4-2.44 0-2.82 1.9-2.82 3.86V24H8.74V8.25Z" />
              </svg>
              <a
                href="https://www.linkedin.com/in/akesha-bandara-89843131a/"
                className="text-primary underline-offset-2 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/akesha-bandara-89843131a
              </a>
            </li>
          </ul>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Open to frontend/UI/UX/React internships where design meets code.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
