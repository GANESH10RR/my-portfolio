// src/components/Contact.jsx
import React from 'react';
import { Row, Col } from 'react-bootstrap';

const links = [
  { icon: '✉️', label: 'Email',    value: 'mallepogulaganesh01@gmail.com', href: 'mailto:mallepogulaganesh01@gmail.com' },
  { icon: '📞', label: 'Phone',    value: '+91-9030220383',                  href: 'tel:+919030220383' },
  { icon: '🔗', label: 'LinkedIn', value: 'mallepogula-ganesh-296ba2333',    href: 'https://linkedin.com/in/mallepogula-ganesh-296ba2333' },
  { icon: '⬡',  label: 'GitHub',   value: 'GANESH10RR',                      href: 'https://github.com/GANESH10RR' },
];

export default function Contact() {
  return (
    <div>
      <div className="panel-accent-bar" style={{ background: 'rgba(255,255,255,0.2)' }} />
      <div className="sec contact-panel" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <Row className="w-100 align-items-center g-5">
          <Col lg={6}>
            <h2 className="contact-big">
              Let's Work<br />
              <span className="underline">Together.</span>
            </h2>
            <p className="contact-sub mb-4">
              Actively seeking entry-level roles in AI/ML Engineering, Data Analytics,
              or Python Development. 2026 B.Tech graduate — ready to contribute from day one.
            </p>
            <div className="d-flex flex-column gap-3">
              {links.map(l => (
                <a key={l.label} className="contact-link" href={l.href} target="_blank" rel="noreferrer">
                  <div className="contact-link-icon">{l.icon}</div>
                  <div>
                    <span className="cl-lbl">{l.label}</span>
                    <span className="cl-val">{l.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </Col>

          <Col lg={6}>
            <div className="avail-card">
              <div className="avail-dot-wrap">
                <div className="avail-dot" />
                <span className="avail-status">Available Now</span>
              </div>
              <div className="avail-title">🎯 What I'm Looking For</div>
              <p className="avail-desc">
                Entry-level or internship roles in AI/ML Engineering, Data Analytics,
                or Python Development.<br /><br />
                Based in Dharmavaram, Andhra Pradesh. Open to remote positions and
                relocation across India.
              </p>
              <div className="d-flex flex-wrap gap-2 mt-3">
                {['AI / ML', 'Data Analytics', 'Python Dev', 'Remote OK', 'Relocation OK'].map(chip => (
                  <span key={chip} className="avail-chip">{chip}</span>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}
