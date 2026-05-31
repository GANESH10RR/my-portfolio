// src/components/Sidebar.jsx
import React from 'react';

const navItems = [
  { id: 'home',       icon: '🏠', label: 'Home' },
  { id: 'skills',     icon: '⚡', label: 'Skills' },
  { id: 'experience', icon: '💼', label: 'Experience' },
  { id: 'projects',   icon: '🚀', label: 'Projects' },
  { id: 'education',  icon: '🎓', label: 'Education' },
  { id: 'contact',    icon: '✉️', label: 'Contact' },
];

export default function Sidebar({ active, onNav }) {
  return (
    <nav className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-initials">MG</div>
        <div className="brand-name">Mallepogula Ganesh</div>
        <div className="brand-title">CS Undergraduate · 2026</div>
      </div>

      <div className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${active === item.id ? 'active' : ''}`}
            onClick={() => onNav(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <a href="https://github.com/GANESH10RR" target="_blank" rel="noreferrer">
          ⬡ &nbsp;GANESH10RR
        </a>
        <a href="https://linkedin.com/in/mallepogula-ganesh-296ba2333" target="_blank" rel="noreferrer">
          🔗 &nbsp;LinkedIn
        </a>
      </div>
    </nav>
  );
}
