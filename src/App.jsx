// src/App.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';

import Sidebar    from './components/Sidebar';
import Cursor     from './components/Cursor';
import Home       from './components/Home';
import Skills     from './components/Skills';
import Experience from './components/Experience';
import Projects   from './components/Projects';
import Education  from './components/Education';
import Contact    from './components/Contact';

const PANELS = ['home', 'skills', 'experience', 'projects', 'education', 'contact'];

const PANEL_MAP = {
  home:       Home,
  skills:     Skills,
  experience: Experience,
  projects:   Projects,
  education:  Education,
  contact:    Contact,
};

export default function App() {
  const [active,   setActive]   = useState('home');
  const [exiting,  setExiting]  = useState(null);
  const wheelLock = useRef(false);

  const navigate = useCallback((id) => {
    if (id === active) return;
    setExiting(active);
    setTimeout(() => setExiting(null), 280);
    setTimeout(() => setActive(id), 260);
  }, [active]);

  // Keyboard navigation
  useEffect(() => {
    const handler = e => {
      const idx = PANELS.indexOf(active);
      if (e.key === 'ArrowDown') navigate(PANELS[Math.min(idx + 1, PANELS.length - 1)]);
      if (e.key === 'ArrowUp')   navigate(PANELS[Math.max(idx - 1, 0)]);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [active, navigate]);

  // Scroll wheel navigation
  useEffect(() => {
    const handler = e => {
      if (wheelLock.current) return;
      wheelLock.current = true;
      setTimeout(() => { wheelLock.current = false; }, 800);
      const idx = PANELS.indexOf(active);
      if (e.deltaY > 0) navigate(PANELS[Math.min(idx + 1, PANELS.length - 1)]);
      else               navigate(PANELS[Math.max(idx - 1, 0)]);
    };
    window.addEventListener('wheel', handler, { passive: true });
    return () => window.removeEventListener('wheel', handler);
  }, [active, navigate]);

  return (
    <>
      <Cursor />
      <div className="portfolio-wrap">
        <Sidebar active={active} onNav={navigate} />
        <main className="main-content">
          {PANELS.map(id => {
            const PanelComponent = PANEL_MAP[id];
            const isActive  = active  === id;
            const isExiting = exiting === id;
            return (
              <div
                key={id}
                className={`panel ${isActive ? 'active' : ''} ${isExiting ? 'exiting' : ''}`}
              >
                <PanelComponent onNav={navigate} />
              </div>
            );
          })}
        </main>
      </div>
    </>
  );
}
