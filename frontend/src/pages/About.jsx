import React from 'react';

export default function About() {
  return (
    <div className="main-content">
      <div className="card" style={{ maxWidth: '900px', textAlign: 'left' }}>
        <h1 className="title" style={{ textAlign: 'center' }}>About CRCCF Employee Hub</h1>
        <p className="subtitle">Official Centralized Management for CR Cyber Crime Foundation</p>

        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem' }}>Our Purpose</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            The <strong>CR Cyber Crime Foundation (CRCCF)</strong> is dedicated to creating a safer digital space. 
            As our foundation grows, we require a robust, secure, and centralized system to manage our greatest asset: our employees and investigators. 
            This web application serves as the single source of truth for all employee data within the foundation.
          </p>

          <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem' }}>Key Features for our Team</h3>
          <ul style={{ color: 'var(--text-secondary)', marginLeft: '1.5rem', marginBottom: '1.5rem', lineHeight: '2' }}>
            <li><strong>Role-Based Access:</strong> Separate secure environments for administrative management and individual employee access.</li>
            <li><strong>Digital Identity (QR Codes):</strong> Every CRCCF employee is assigned a unique digital ID via QR code for instant official verification.</li>
            <li><strong>Centralized Data:</strong> Complete lifecycle management from registration to detailed profile tracking.</li>
            <li><strong>Secure Infrastructure:</strong> Built with enterprise-grade JWT authentication and hashed data storage.</li>
          </ul>

          <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', marginTop: '2rem', textAlign: 'center' }}>
            Generated for CR Cyber Crime Foundation — Managing employee details in one place for a more efficient and secure organization.
          </p>
        </div>
      </div>
    </div>
  );
}
