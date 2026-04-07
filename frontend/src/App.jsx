import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About"; // New import
import QRPage from "./pages/QRPage";
import EmployeePage from "./pages/EmployeePage";
import AdminDashboard from "./pages/AdminDashboard";
import EditEmployee from "./pages/EditEmployee";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} /> 
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/qr/:id" element={<QRPage />} />
          <Route path="/employee/:id" element={<EmployeePage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/edit/:id" element={<EditEmployee />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}