import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: String,
  fatherName: String,
  motherName: String,
  employeeId: { type: String, unique: true, required: true }
}, { timestamps: true });

export default mongoose.model("Employee", employeeSchema);