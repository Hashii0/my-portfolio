'use client';

import {useEffect, useState} from 'react';
import {Moon, Sun} from 'lucide-react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    function syncTheme() {
      const theme = document.documentElement.dataset.theme;
      setDark(theme ? theme === 'dark' : preference.matches);
    }
    syncTheme();
    preference.addEventListener('change', syncTheme);
    return () => preference.removeEventListener('change', syncTheme);
  }, []);

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
  }

  return <button className="theme-toggle" type="button" aria-label="Dark mode" aria-pressed={dark} onClick={toggleTheme}>
    {dark ? <Sun size={17} aria-hidden="true"/> : <Moon size={17} aria-hidden="true"/>}
  </button>;
}
