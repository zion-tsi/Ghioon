import React, { useState } from "react";
import { FaPhone, FaGoogle, FaApple, FaEye, FaEyeSlash } from "react-icons/fa";
import {loginUser} from "../service/api"; // Keep consistent name
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", { email, password });

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        setMessage("✅ Login successful!");
        setTimeout(() => navigate("/dashboard"), 1000);
      } else {
        setMessage("Invalid credentials ❌");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen flex">
      {/* Left Section */}
      <div className="w-1/2 bg-white flex justify-center items-center p-8">
        <div className="bg-blue-900 text-white rounded-xl p-8 max-w-md text-center shadow-lg">
          <img
            src="https://via.placeholder.com/200x400.png?text=Preview"
            alt="App Preview"
            className="w-full mx-auto mb-6"
          />
          <h2 className="text-xl font-bold mb-2">Get Ghiion App</h2>
          <p className="text-sm mb-4">
            Download Ghiion App For Free To Find products, communicate with
            suppliers, and manage with the Ghiion app anytime, anywhere.
          </p>
          <div className="flex justify-center gap-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="w-28"
            />
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="w-28"
            />
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-1/2 flex flex justify-center items-center p-8">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

          <form onSubmit={handleLogin}>
            <label className="block text-sm mb-1">Email or Phone</label>
            <input
              type="text"
              placeholder="Enter your email or phone..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded mb-4 focus:outline-none"
            />

            <label className="block text-sm mb-1">Password</label>
            <div className="relative mb-4">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none"
              />
              <span
                className="absolute right-3 top-3 text-gray-500 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="text-right text-sm text-blue-600 mt-1 cursor-pointer hover:underline">
              Forget password?
            </div>

            <button
              onClick={handleLogin}
              type="submit"
              disabled={loading}
              className="w-full mt-4 py-2 bg-[#07296e] text-white rounded hover:bg-[#061d4d]"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

            {message && (
              <div className="mt-4 text-center text-sm text-red-600">
                {message}
              </div>
            )}
          </form>

          <div className="text-center my-4 text-gray-500 text-sm">
            OR CONTINUE WITH
          </div>

          <div className="flex justify-center gap-4">
            <button className="flex items-center gap-2 border px-4 py-2 rounded text-sm">
              <FaPhone /> Phone
            </button>
            <button className="flex items-center gap-2 border px-4 py-2 rounded text-sm">
              <FaGoogle /> Google
            </button>
            <button className="flex items-center gap-2 border px-4 py-2 rounded text-sm">
              <FaApple /> Apple
            </button>
          </div>

          <div className="text-center mt-6 text-sm text-blue-600 cursor-pointer hover:underline">
            Continue as Guest →
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
