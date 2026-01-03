import React from 'react';

function Navbar() {
  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-slate-50/80 backdrop-blur-md transition-colors dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <span className="text-sm font-semibold text-primary">
          Akesha<span className="text-slate-900 dark:text-slate-100">.dev</span>
        </span>
        <div className="hidden gap-5 text-xs text-slate-700 sm:flex dark:text-slate-200">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
