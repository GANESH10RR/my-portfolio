// src/components/Projects.jsx
import React from 'react';
import { Row, Col } from 'react-bootstrap';

const projects = [
  {
    icon: '🍎',
    badge: { label: 'GitHub ↗', cls: 'proj-badge-gh' },
    title: 'Rotten Fruit & Vegetable Detection via Transfer Learning',
    desc: 'Applied Transfer Learning on a pre-trained CNN to classify produce as fresh or rotten. Implemented data augmentation, fine-tuning, and full evaluation pipeline on real image datasets.',
    tags: ['Python', 'Transfer Learning', 'CNN', 'Deep Learning'],
    link: 'https://github.com/GANESH10RR/Transfer-learning-for-identifying-Rotten-Fruit-and-vegetables-.git',
    linkLabel: 'View on GitHub →',
    featured: true,
  },
  {
    icon: '💬',
    badge: { label: 'Built', cls: 'proj-badge-built' },
    title: 'FAQ Chatbot',
    desc: 'Rule-based chatbot using NLP fundamentals with predefined responses and intent matching for common user queries.',
    tags: ['Python', 'NLP', 'Rule-based'],
    link: '#',
    linkLabel: 'View Soon →',
    featured: false,
  },
  {
    icon: '📈',
    badge: { label: 'Active', cls: 'proj-badge-active' },
    title: 'Personal Trading Journal',
    desc: 'Structured journal to log trades, entry/exit points and outcomes — used for performance analysis and strategy improvement.',
    tags: ['Data Analysis', 'Finance', 'Tracking'],
    link: '#',
    linkLabel: 'View Details →',
    featured: false,
  },
];

export default function Projects() {
  return (
    <div>
      <div className="panel-accent-bar" />
      <div className="sec projects-panel">
        <div className="sec-label">03 · Selected Work</div>
        <div className="sec-title">Projects</div>
        <Row className="g-3">
          {projects.map(p => (
            <Col md={p.featured ? 12 : 6} lg={p.featured ? 4 : 4} key={p.title}>
              <div className={`project-card ${p.featured ? 'featured' : ''}`}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="proj-icon-box">{p.icon}</div>
                  <span className={`proj-badge ${p.badge.cls}`}>{p.badge.label}</span>
                </div>
                <div className="proj-title mb-2">{p.title}</div>
                <p className="proj-desc mb-3">{p.desc}</p>
                <div className="d-flex flex-wrap gap-1 mb-3">
                  {p.tags.map(t => <span key={t} className="proj-tag">{t}</span>)}
                </div>
                <a className="proj-link mt-auto" href={p.link} target="_blank" rel="noreferrer">
                  {p.linkLabel}
                </a>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}
