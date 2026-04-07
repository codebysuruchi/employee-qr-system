import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      alert("Invalid credentials check again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Admin Login</h1>
        <p className="subtitle">Please enter your credentials to manage the portal</p>
        
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label className="label">Admin Email</label>
            <input required type="email" className="input" placeholder="admin@employee.com" onChange={(e) => setEmail(e.target.value)} />
          </div>
          
          <div className="input-group">
            <label className="label">Password</label>
            <input required type="password" className="input" placeholder="••••••••" onChange={(e) => setPassword(e.target.value)} />
          </div>

          <button className="button" disabled={loading}>
            {loading ? "Authenticating..." : "Login to Portal"}
          </button>
        </form>
      </div>
    </div>
  );
}