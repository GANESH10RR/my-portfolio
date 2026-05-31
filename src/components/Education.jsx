// src/components/Education.jsx
import React from 'react';
import { Row, Col } from 'react-bootstrap';

export default function Education() {
  return (
    <div>
      <div className="panel-accent-bar" />
      <div className="sec education-panel">
        <div className="sec-label">04 · Academic Background</div>
        <div className="sec-title">Education</div>
        <Row className="g-3">
          {/* Featured - B.Tech */}
          <Col md={6} lg={4}>
            <div className="edu-card featured">
              <div className="edu-year">2022 – 2026 · Current</div>
              <div className="edu-degree">B.Tech — CSE</div>
              <div className="edu-spec">Computer Science & Engineering</div>
              <div className="edu-school mb-3">Sanskrithi School of Engineering</div>
              <div className="d-flex flex-wrap gap-2">
                {['AI / ML', 'Data Analytics', 'Python', 'Final Year'].map(chip => (
                  <span key={chip} className="edu-chip">{chip}</span>
                ))}
              </div>
            </div>
          </Col>

          {/* Intermediate */}
          <Col md={6} lg={4}>
            <div className="edu-card">
              <div className="edu-year">2022</div>
              <div className="edu-degree">Intermediate — MPC</div>
              <div className="edu-spec">Mathematics, Physics, Chemistry</div>
              <div className="edu-school">SV Junior College</div>
            </div>
          </Col>

          {/* SSC */}
          <Col md={6} lg={4}>
            <div className="edu-card">
              <div className="edu-year">2020</div>
              <div className="edu-degree">SSC</div>
              <div className="edu-spec">Secondary School Certificate</div>
              <div className="edu-school">SPCS Municipal High School</div>
            </div>
          </Col>

          {/* Extras */}
          <Col md={12} lg={8}>
            <div className="extras-card">
              <div className="extras-label">Extra-curriculars &amp; Interests</div>
              <div className="extra-item">Delivered academic presentation in 1st year to a cross-branch student audience</div>
              <div className="extra-item">Actively trading in financial markets — studying risk management &amp; market analysis</div>
              <div className="extra-item">Regular listener of financial market and investing podcasts</div>
              <div className="extra-item">Keen interest in AI applications in financial market prediction</div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}
