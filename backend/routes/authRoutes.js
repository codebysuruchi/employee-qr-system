import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Employee from "../models/Employee.js";

const router = express.Router();

// Register (Public, but ideally Admin only or limited)
router.post("/register", async (req, res) => {
  try {
    const { email, password, role, ...profile } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    
    let employeeRef = null;
    
    // If it's an employee, we create the reference profile
    if (role === "employee") {
      const newEmployee = new Employee({ ...profile, email });
      const savedDoc = await newEmployee.save();
      employeeRef = savedDoc._id;
    }

    const newUser = new User({
      email,
      password: hashedPassword,
      role: role || "employee",
      employeeRef
    });

    await newUser.save();
    res.status(201).json({ msg: "Role registered successfully", role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role, employeeRef: user.employeeRef },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        role: user.role,
        email: user.email,
        employeeRef: user.employeeRef
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
