import express from "express";
import Employee from "../models/Employee.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { checkRole } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ✅ GET /api/employees/me — Get current employee profile (Employee only)
router.get("/me", authMiddleware, async (req, res) => {
  try {
    if (!req.user.employeeRef) {
      return res.status(404).json({ msg: "Employee profile not found" });
    }
    const profile = await Employee.findById(req.user.employeeRef);
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ POST /api/employees — Create employee (Admin only)
router.post("/", authMiddleware, checkRole(["admin"]), async (req, res) => {
  try {
    const { name, email, phone, address, employeeId, fatherName, motherName } = req.body;
    if (!name || !email || !phone || !employeeId) {
      return res.status(400).json({ msg: "Name, email, phone, and employee ID required" });
    }

    const existing = await Employee.findOne({ employeeId });
    if (existing) return res.status(409).json({ msg: "Employee ID already exists" });

    const newEmployee = new Employee({ name, email, phone, address, employeeId, fatherName, motherName });
    await newEmployee.save();
    res.status(201).json(newEmployee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ GET /api/employees — Get all employees (Admin only)
router.get("/", authMiddleware, checkRole(["admin"]), async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ GET /api/employees/:id — Public view (QR Scan)
router.get("/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ msg: "Employee not found" });
    // Secure selective exposure if needed
    res.json(employee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ PUT /api/employees/:id — Update (Admin only)
router.put("/:id", authMiddleware, checkRole(["admin"]), async (req, res) => {
  try {
    const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ msg: "Employee not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ DELETE /api/employees/:id — Delete (Admin only)
router.delete("/:id", authMiddleware, checkRole(["admin"]), async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ msg: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;