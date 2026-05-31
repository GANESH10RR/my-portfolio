// src/components/Experience.jsx
import React from 'react';
import { Row, Col } from 'react-bootstrap';

export default function Experience() {
  return (
    <div>
      <div className="panel-accent-bar" />
      <div className="sec exp-panel">
        <div className="sec-label">02 · Work History</div>
        <div className="sec-title">Internship Experience</div>

        {/* Featured Card */}
        <div className="exp-featured mb-3">
          <Row>
            <Col md={8}>
              <div className="exp-role-name">AI &amp; Machine Learning Intern</div>
              <div className="exp-company-name">SmartInterns</div>
              <span className="exp-duration-badge">4 Months</span>
              <ul className="exp-points mt-3">
                <li>Worked on core concepts of AI and Machine Learning — built strong theoretical and applied foundations</li>
                <li>Performed data preprocessing pipelines and built ML classification models using Python</li>
                <li>Gained hands-on exposure to supervised learning — training, validation, and model evaluation</li>
              </ul>
            </Col>
            <Col md={4} className="d-flex flex-column gap-2 justify-content-start mt-3 mt-md-0">
              {['Python', 'Machine Learning', 'Supervised Learning', 'Data Preprocessing'].map(tag => (
                <span key={tag} style={{ background:'rgba(255,255,255,0.15)', color:'#fff', fontSize:'0.76rem', fontWeight:600, padding:'0.4rem 0.85rem', borderRadius:'8px', textAlign:'center' }}>
                  {tag}
                </span>
              ))}
            </Col>
          </Row>
        </div>

        {/* Regular + Stat */}
        <Row className="g-3">
          <Col md={8}>
            <div className="exp-regular">
              <div className="exp-role-name">Data Analytics Intern</div>
              <div className="exp-company-name">SmartInterns</div>
              <span className="exp-duration-badge">2 Months</span>
              <ul className="exp-points mt-3">
                <li>Worked on data analytics fundamentals — data cleaning, transformation, and exploratory analysis</li>
                <li>Used Python to extract actionable insights from raw datasets</li>
                <li>Developed understanding of data-driven reporting and professional decision-making</li>
              </ul>
            </div>
          </Col>
          <Col md={4}>
            <div className="exp-stat-box">
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎯</div>
              <div className="exp-stat-num">6</div>
              <div className="exp-stat-lbl">Months Total at SmartInterns</div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}
