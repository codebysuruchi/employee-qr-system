import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "./models/Admin.js";

const MONGO_URI = "mongodb://localhost:27017/employee-qr";

const createAdmin = async () => {
  try {
    // ✅ Wait for DB connection
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected");

    // ✅ Check if admin already exists
    const existingAdmin = await Admin.findOne({
      email: "admin@gmail.com",
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit();
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash("admin123", 10);

    // ✅ Create admin
    await Admin.create({
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    console.log("Admin Created Successfully");
    process.exit();
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

createAdmin();