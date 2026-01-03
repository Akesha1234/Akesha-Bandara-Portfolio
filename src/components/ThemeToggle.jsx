import React from 'react';

function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === 'dark';

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="fixed right-4 top-4 z-50 flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-3 py-1 text-xs font-medium shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:border-primary dark:border-slate-700 dark:bg-slate-900/80"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        {/* Sun */}
        <span
          className={`absolute h-4 w-4 rounded-full bg-yellow-400 shadow-md transition-all ${
            isDark ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
          }`}
        />
        {/* Moon */}
        <span
          className={`absolute h-4 w-4 rounded-full bg-slate-200 transition-all dark:bg-slate-100 ${
            isDark ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
        />
      </span>
      <span className="hidden sm:inline">
        {isDark ? 'Dark mode' : 'Light mode'}
      </span>
    </button>
  );
}

export default ThemeToggle;
