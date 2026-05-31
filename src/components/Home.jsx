// src/components/Home.jsx
import React from 'react';
import { Row, Col } from 'react-bootstrap';

export default function Home({ onNav }) {
  return (
    <div className="panel-accent-bar-wrap">
      <div className="panel-accent-bar" />
      <div className="home-panel sec d-flex align-items-center" style={{ minHeight: '100vh', position: 'relative', padding: '0' }}>
        <div className="home-bg-dots" />
        <div className="home-bg-blob" />

        <div className="home-content">
          <Row className="align-items-center">
            <Col lg={7}>
              <div className="hero-badge mb-3">
                <span className="blink" />
                Open to Opportunities · Dharmavaram, AP
              </div>

              <h1 className="hero-name">
                Mallepogula<br />
                <span className="blue">Ganesh</span>
              </h1>

              <p className="hero-role">CS Undergraduate · AI &amp; ML Enthusiast</p>

              <p className="hero-bio">
                Passionate about building intelligent systems with Machine Learning,
                Data Analytics and Python. 6 months of real internship experience —
                ready to contribute from day one.
              </p>

              <div className="hero-btns">
                <button className="btn-solid" onClick={() => onNav('projects')}>
                  View Projects ↗
                </button>
                <button className="btn-outline" onClick={() => onNav('contact')}>
                  Let's Talk →
                </button>
              </div>

              <div className="hero-stats">
                <div>
                  <span className="hstat-num">6+</span>
                  <span className="hstat-lbl">Months Internship</span>
                </div>
                <div>
                  <span className="hstat-num">3</span>
                  <span className="hstat-lbl">Projects Built</span>
                </div>
                <div>
                  <span className="hstat-num">2026</span>
                  <span className="hstat-lbl">Graduating</span>
                </div>
              </div>
            </Col>

            <Col lg={3} className="d-none d-lg-block">
              <div className="hero-card">
                <div className="hc-label">Tech Stack</div>
                {[
                  { color: '#3776AB', label: 'Python' },
                  { color: '#FF6B2B', label: 'Machine Learning' },
                  { color: '#00CC88', label: 'Data Analytics' },
                  { color: '#336791', label: 'SQL' },
                  { color: '#1a56ff', label: 'GitHub' },
                ].map(item => (
                  <div className="hc-item" key={item.label}>
                    <span className="hc-dot" style={{ background: item.color }} />
                    {item.label}
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
}
