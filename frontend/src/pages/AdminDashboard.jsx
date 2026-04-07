import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/employees", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/admin");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/employees/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(employees.filter(emp => emp._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin");
  };

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [announcement, setAnnouncement] = useState({ title: "", message: "" });

  const postAnnouncement = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/announcements", announcement, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIsModalOpen(false);
      setAnnouncement({ title: "", message: "" });
      alert("✅ Announcement broadcast successfully!");
    } catch (err) {
      alert("❌ Post failed");
    }
  };

  return (
    <div className="main-content">
      <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 className="title" style={{ textAlign: 'left', marginBottom: '0.2rem' }}>Administration Hub</h1>
            <p className="text-secondary">Official CRCCF Platform Oversight</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={() => setIsModalOpen(true)} className="button" style={{ width: 'auto', background: 'var(--secondary)' }}>
              📢 Broadcast Update
            </button>
            <button onClick={handleLogout} className="btn-logout" style={{ padding: '0.8rem 1.5rem' }}>
              Logout
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h4>Total Staff</h4>
            <p className="title" style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>{employees.length}</p>
          </div>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h4>Verified</h4>
            <p className="title" style={{ fontSize: '2.5rem', color: 'var(--secondary)' }}>{employees.filter(e => e.employeeId).length}</p>
          </div>
        </div>

        {/* Announcement Modal */}
        {isModalOpen && (
          <div className="modal-overlay">
            <div className="card" style={{ maxWidth: '500px' }}>
              <h2 className="title">Broadcast Message</h2>
              <p className="subtitle">This will notify all registered CRCCF employees.</p>
              <form onSubmit={postAnnouncement}>
                <div className="input-group">
                  <label className="label">Announcement Title</label>
                  <input 
                    className="input" 
                    value={announcement.title} 
                    onChange={(e) => setAnnouncement({...announcement, title: e.target.value})}
                    required 
                  />
                </div>
                <div className="input-group">
                  <label className="label">Message Content</label>
                  <textarea 
                    className="input" 
                    style={{ minHeight: '100px', resize: 'none' }}
                    value={announcement.message} 
                    onChange={(e) => setAnnouncement({...announcement, message: e.target.value})}
                    required 
                  />
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button type="submit" className="button">Send Announcement</button>
                  <button type="button" onClick={() => setIsModalOpen(false)} className="button" style={{ background: '#f3f4f6', color: '#111827' }}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="card" style={{ maxWidth: '100%', marginBottom: '2rem', padding: '1.5rem' }}>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <input 
              className="input" 
              placeholder="Filter by name, ID or official email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p>Analyzing employee database...</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Badge ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Official Phone</th>
                  <th>Joined</th>
                  <th>Operations</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map(emp => (
                  <tr key={emp._id}>
                    <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{emp.employeeId}</td>
                    <td style={{ fontWeight: 500 }}>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td>{new Date(emp.createdAt).toLocaleDateString()}</td>
                    <td className="actions">
                      <button onClick={() => navigate(`/qr/${emp._id}`)} className="btn-icon" title="View Official QR">🆔</button>
                      <button onClick={() => navigate(`/admin/edit/${emp._id}`)} className="btn-icon" title="Update Profile">✏️</button>
                      <button onClick={() => handleDelete(emp._id)} className="btn-icon btn-delete" title="Remove Profile">🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
