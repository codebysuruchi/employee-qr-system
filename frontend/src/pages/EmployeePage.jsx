import "../index.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function EmployeePage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/employees/${id}`)
      .then(res => setData(res.data))
      .catch(err => setError("Employee not found"));
  }, [id]);

  if (error) return (
    <div className="container">
      <div className="card">
        <h2 className="title" style={{ color: '#ef4444' }}>Error</h2>
        <p className="subtitle">{error}</p>
      </div>
    </div>
  );

  if (!data) return (
    <div className="container">
      <div className="title">Loading Profile...</div>
    </div>
  );

  return (
    <div className="container">
      <div className="card">
        <div className="badge" style={{ marginBottom: '1rem' }}>OFFICIAL RECORD</div>
        <h2 className="title">{data.name}</h2>
        <p className="subtitle">{data.email}</p>
        
        <div className="info-list" style={{ textAlign: 'left', marginTop: '2rem' }}>
          <div className="info-item" style={{ marginBottom: '1rem' }}>
            <label className="label" style={{ marginBottom: '0.2rem' }}>Employee ID</label>
            <p style={{ fontWeight: 500, color: 'var(--secondary)' }}>{data.employeeId}</p>
          </div>
          
          <div className="info-item" style={{ marginBottom: '1rem' }}>
            <label className="label" style={{ marginBottom: '0.2rem' }}>Phone</label>
            <p style={{ fontWeight: 500 }}>{data.phone}</p>
          </div>

          <div className="info-item" style={{ marginBottom: '1rem' }}>
            <label className="label" style={{ marginBottom: '0.2rem' }}>Father's Name</label>
            <p style={{ fontWeight: 500 }}>{data.fatherName || 'N/A'}</p>
          </div>

          <div className="info-item" style={{ marginBottom: '1rem' }}>
            <label className="label" style={{ marginBottom: '0.2rem' }}>Mother's Name</label>
            <p style={{ fontWeight: 500 }}>{data.motherName || 'N/A'}</p>
          </div>

          <div className="info-item">
            <label className="label" style={{ marginBottom: '0.2rem' }}>Address</label>
            <p style={{ fontWeight: 500 }}>{data.address || 'N/A'}</p>
          </div>
        </div>

        <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #f3f4f6' }}>
          <p className="text-sm">Verified On {new Date(data.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
}