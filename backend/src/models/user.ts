import mongoose from "mongoose";

export interface IUser extends mongoose.Document {
  email: string;
  password: string; // hashed
  name?: string;
  role?: "user" | "admin";
}

const UserSchema = new mongoose.Schema<IUser>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String },
  role: { type: String, enum: ["user", "admin"], default: "user" }
}, { timestamps: true });

const User = mongoose.model<IUser>("User", UserSchema);
export default User;
