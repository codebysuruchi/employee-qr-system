import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "employee", // Default to employee
    name: "",
    phone: "",
    employeeId: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post("http://localhost:5000/api/auth/register", formData);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-content">
      <div className="card">
        <h2 className="title">Join EmpSync</h2>
        <p className="subtitle">Securely register for a role.</p>

        {error && <div className="badge" style={{ background: '#fee2e2', color: '#ef4444', marginBottom: '1.5rem', display: 'block', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <label className="label">Register As</label>
            <select 
              className="input" 
              value={formData.role} 
              onChange={(e) => setFormData({...formData, role: e.target.value})}
            >
              <option value="employee">Employee</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="input-group">
            <label className="label">Full Name</label>
            <input 
              className="input" 
              placeholder="e.g. John Doe"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>

          <div className="input-group">
            <label className="label">E-mail Address</label>
            <input 
              type="email" 
              className="input" 
              placeholder="e.g. john@company.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>

          <div className="input-group">
            <label className="label">Phone Number</label>
            <input 
              className="input" 
              placeholder="+91 12345 67890"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>

          {formData.role === 'employee' && (
            <div className="input-group">
              <label className="label">Employee ID (Assigned)</label>
              <input 
                className="input" 
                placeholder="EMP-XXXX"
                value={formData.employeeId}
                onChange={(e) => setFormData({...formData, employeeId: e.target.value})}
                required
              />
            </div>
          )}

          <div className="input-group">
            <label className="label">Secure Password</label>
            <input 
              type="password" 
              className="input" 
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>

          <button type="submit" className="button" disabled={loading}>
            {loading ? 'Processing...' : 'Create Account Now'}
          </button>
        </form>

        <p className="text-sm" style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          By joining, you agree to our terms & privacy policy.
        </p>
      </div>
    </div>
  );
}
