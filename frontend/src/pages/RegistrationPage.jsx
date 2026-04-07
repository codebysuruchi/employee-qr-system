import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function RegistrationPage() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/employees", form);
      navigate(`/qr/${res.data._id}`);
    } catch (err) {
      alert("Registration failed: " + (err.response?.data?.msg || err.message));
    } finally {
      setLoading(false);
    }
  };

  const updateForm = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Join Us</h1>
        <p className="subtitle">Please fill in your details to register</p>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="label">Full Name</label>
            <input required className="input" placeholder="John Doe" onChange={e=>updateForm('name', e.target.value)}/>
          </div>
          
          <div className="input-group">
            <label className="label">Email Address</label>
            <input required type="email" className="input" placeholder="john@example.com" onChange={e=>updateForm('email', e.target.value)}/>
          </div>

          <div className="input-group">
            <label className="label">Employee ID</label>
            <input required className="input" placeholder="EMP-123" onChange={e=>updateForm('employeeId', e.target.value)}/>
          </div>

          <div className="input-group">
            <label className="label">Phone Number</label>
            <input required className="input" placeholder="+1 (555) 000-0000" onChange={e=>updateForm('phone', e.target.value)}/>
          </div>

          <div className="input-group">
            <label className="label">Address</label>
            <input className="input" placeholder="123 Street, City" onChange={e=>updateForm('address', e.target.value)}/>
          </div>

          <div className="input-group">
            <label className="label">Father's Name</label>
            <input className="input" placeholder="Father's Full Name" onChange={e=>updateForm('fatherName', e.target.value)}/>
          </div>

          <div className="input-group">
            <label className="label">Mother's Name</label>
            <input className="input" placeholder="Mother's Full Name" onChange={e=>updateForm('motherName', e.target.value)}/>
          </div>

          <button className="button" disabled={loading}>
            {loading ? "Registering..." : "Generate QR Code"}
          </button>
        </form>
      </div>
    </div>
  );
}