import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "employee"], default: "employee" },
  employeeRef: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" } // Link to employee profile if role is employee
}, { timestamps: true });

export default mongoose.model("User", userSchema);
