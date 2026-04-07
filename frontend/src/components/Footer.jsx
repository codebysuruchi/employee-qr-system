import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer" style={{ marginTop: 'auto' }}>
      <div className="footer-container">
        <div className="footer-section">
          <h4>CR Cyber Crime Foundation</h4>
          <p>The centralized hub for for managing CRCCF's foundation workforce and digital security credentials.</p>
        </div>
        <div className="footer-section">
          <h4>CRCCF Support</h4>
          <a href="#">Security Portal</a>
          <a href="#">Privacy Policy</a>
          <p>📩 support@crccf.org</p>
        </div>
        <div className="footer-section">
          <h4>Platform Tools</h4>
          <div className="social-links">
            <Link to="/about">About Hub</Link>
            <Link to="/login">Employee Access</Link>
          </div>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} CR Cyber Crime Foundation (CRCCF). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
