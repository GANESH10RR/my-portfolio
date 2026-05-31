// src/components/Skills.jsx
import React from 'react';
import { Row, Col } from 'react-bootstrap';

const skills = [
  { icon: '🐍', name: 'Python',          desc: 'Data processing, ML pipelines, scripting and automation workflows.',    level: 75, badge: 'Intermediate', color: '#1a56ff' },
  { icon: '🤖', name: 'Machine Learning', desc: 'Supervised learning, Transfer Learning with CNNs, model evaluation.',     level: 68, badge: 'Intermediate', color: '#1a56ff' },
  { icon: '📊', name: 'Data Analytics',  desc: 'Data cleaning, EDA, insight extraction and data-driven reporting.',       level: 70, badge: 'Intermediate', color: '#00cc88' },
  { icon: '🗄️', name: 'SQL',             desc: 'Database querying, data retrieval and basic data management tasks.',      level: 50, badge: 'Beginner',     color: '#ffc800' },
  { icon: '💬', name: 'NLP Basics',      desc: 'Rule-based chatbot logic, intent matching, response system design.',      level: 48, badge: 'Beginner',     color: '#ff6b2b' },
  { icon: '🔧', name: 'Dev Tools',       desc: 'GitHub version control, VS Code, command-line workflow management.',      level: 65, badge: 'Intermediate', color: '#1a56ff' },
];

export default function Skills() {
  return (
    <div>
      <div className="panel-accent-bar" />
      <div className="sec skills-panel">
        <div className="sec-label">01 · Capabilities</div>
        <div className="sec-title">Technical Skills</div>
        <Row className="g-3">
          {skills.map(sk => (
            <Col md={6} lg={4} key={sk.name}>
              <div className="skill-card" style={{ '--bar-color': sk.color }}>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div className="skill-icon-box">{sk.icon}</div>
                  <span className="skill-badge">{sk.badge}</span>
                </div>
                <div className="skill-name">{sk.name}</div>
                <div className="skill-desc">{sk.desc}</div>
                <div className="skill-bar">
                  <div className="skill-bar-fill" style={{ width: `${sk.level}%` }} />
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}
