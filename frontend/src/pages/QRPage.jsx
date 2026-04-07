import "../index.css";
import { useParams, Link } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

export default function QRPage() {
  const { id } = useParams();
  const url = `${window.location.origin}/employee/${id}`;

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Registration Successful!</h2>
        <p className="subtitle">Scan the code below to view employee profile</p>

        <div className="qr-container">
          <div className="qr-box">
            <QRCodeCanvas 
              value={url} 
              size={200}
              level="H"
              includeMargin={true}
            />
          </div>
          
          <div className="badge">SCAN ME</div>
        </div>

        <div style={{ marginTop: '2rem', borderTop: '1px solid #f3f4f6', paddingTop: '1.5rem' }}>
          <p className="text-sm">Direct Link:</p>
          <p className="text-sm word-break" style={{ color: 'var(--primary)', fontWeight: 500 }}>{url}</p>
        </div>

        <Link to="/" style={{ textDecoration: 'none', marginTop: '1.5rem', display: 'block' }}>
           <button className="button" style={{ background: 'white', color: 'var(--primary)', border: '1px solid var(--primary)' }}>
             Register Another
           </button>
        </Link>
      </div>
    </div>
  );
}