import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [announcements, setAnnouncements] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    if (user) {
      fetchAnnouncements();
    }
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/announcements", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAnnouncements(res.data);
    } catch (err) {
      console.error("Notif fetch error", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🛡️</span>
          <span>CRCCF Hub</span>
        </Link>
        
        <div className="nav-links">
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/about" className="nav-item">About</Link>
          {user && (
            <Link to={user.role === 'admin' ? '/admin/dashboard' : `/employee/${user.employeeRef}`} className="nav-item">
              Dashboard
            </Link>
          )}
        </div>

        <div className="nav-actions">
          <button onClick={toggleTheme} className="btn-icon theme-toggle" title="Toggle Theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {user && (
            <div className="dropdown notif-dropdown">
              <button className="btn-icon" onClick={() => setIsNotifOpen(!isNotifOpen)}>
                🔔 {announcements.length > 0 && <span className="notif-badge">{announcements.length}</span>}
              </button>
              {isNotifOpen && (
                <div className="dropdown-menu notif-menu">
                  <div className="notif-header">Announcements</div>
                  {announcements.length === 0 ? (
                    <div className="notif-item empty">No updates yet.</div>
                  ) : (
                    announcements.map((ann) => (
                      <div key={ann._id} className="notif-item">
                        <p className="notif-title">{ann.title}</p>
                        <p className="notif-msg">{ann.message}</p>
                        <p className="notif-date">{new Date(ann.date).toLocaleDateString()}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          <div className="nav-auth">
            {user ? (
              <div className="user-profile">
                <span className="user-email">{user.email.split('@')[0]}</span>
                <button onClick={handleLogout} className="btn-logout">Logout</button>
              </div>
            ) : (
              <div className="dropdown">
                <button className="btn-auth" onClick={() => setIsOpen(!isOpen)}>
                  Join <span className={isOpen ? 'arrow up' : 'arrow down'}></span>
                </button>
                {isOpen && (
                  <div className="dropdown-menu">
                    <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                    <Link to="/register" onClick={() => setIsOpen(false)}>Register</Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
