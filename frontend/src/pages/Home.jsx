import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="main-content">
      <div className="card" style={{ maxWidth: '800px', textAlign: 'center' }}>
        <h1 className="title">CRCCF Employee Hub</h1>
        <p className="subtitle">
          The official Employee Management & QR Identity System for <strong>CR Cyber Crime Foundation (CRCCF)</strong>. 
          Streamline your foundation's workforce, manage secure profiles, and access digital ID cards in one place.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
          <Link to="/register" className="button" style={{ textDecoration: 'none', width: 'auto', padding: '1rem 2rem' }}>
            Get Started
          </Link>
          <Link to="/about" className="button" style={{ textDecoration: 'none', width: 'auto', padding: '1rem 2rem', background: '#f3f4f6', color: '#111827' }}>
            Learn More
          </Link>
        </div>

        <div className="features" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginTop: '4rem' }}>
          <div className="feature-item">
            <span style={{ fontSize: '2rem' }}>🔐</span>
            <h4 style={{ margin: '1rem 0' }}>Secure Auth</h4>
            <p className="text-sm">JWT-powered login for Admins and Employees.</p>
          </div>
          <div className="feature-item">
            <span style={{ fontSize: '2rem' }}>📷</span>
            <h4 style={{ margin: '1rem 0' }}>QR Profiles</h4>
            <p className="text-sm">Instant profile access via unique QR codes.</p>
          </div>
          <div className="feature-item">
            <span style={{ fontSize: '2rem' }}>📊</span>
            <h4 style={{ margin: '1rem 0' }}>Dashboards</h4>
            <p className="text-sm">Manage everything from a centralized panel.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
