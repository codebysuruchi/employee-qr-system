import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../index.css";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", email: "", employeeId: "", address: "", fatherName: "", motherName: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/employees/${id}`);
        setForm(res.data);
      } catch (err) {
        alert("Failed to fetch employee");
        navigate("/admin/dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/employees/${id}`,
        form,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Updated successfully");
      navigate("/admin/dashboard");
    } catch (err) {
      alert("Update failed");
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Edit Profile</h1>
        <p className="subtitle">Update the official record for {form.employeeId}</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="label">Full Name</label>
            <input required className="input" value={form.name} onChange={e=>setForm({...form, name: e.target.value})}/>
          </div>
          
          <div className="input-group">
            <label className="label">Email</label>
            <input required type="email" className="input" value={form.email} onChange={e=>setForm({...form, email: e.target.value})}/>
          </div>

          <div className="input-group">
            <label className="label">Phone</label>
            <input required className="input" value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})}/>
          </div>

          <div className="input-group">
            <label className="label">Address</label>
            <input className="input" value={form.address} onChange={e=>setForm({...form, address: e.target.value})}/>
          </div>

          <div className="input-group">
            <label className="label">Father's Name</label>
            <input className="input" value={form.fatherName} onChange={e=>setForm({...form, fatherName: e.target.value})}/>
          </div>

          <div className="input-group">
            <label className="label">Mother's Name</label>
            <input className="input" value={form.motherName} onChange={e=>setForm({...form, motherName: e.target.value})}/>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit" className="button">Save Changes</button>
            <button type="button" onClick={() => navigate("/admin/dashboard")} className="button" style={{ background: 'white', color: 'var(--text-secondary)', border: '1px solid #e5e7eb' }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}