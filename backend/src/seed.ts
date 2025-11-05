import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import connectDB  from "./config/db";
import User from "./models/user";

dotenv.config();

async function seed() {
  await connectDB();

  // Clean
  await User.deleteMany({});
  

  // Create admin user
  const hashed = await bcrypt.hash("Admin@1234", 10);
  const admin = new User({ email: "admin@ghioon.com", password: hashed, name: "Ghioon Admin", role: "admin" });
  await admin.save();
  console.log("Admin user created: admin@ghioon.com / Admin@1234");

}