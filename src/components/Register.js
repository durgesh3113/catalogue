import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/axiosConfig";

export default function Register({ onSwitchToLogin }) {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  console.log("Register component rendered");

  const handleChange = (e) => {
    console.log("Input changed:", e.target.name, e.target.value);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    console.log("Submitting registration form with:", form);
    
    try {
      await api.post("/auth/register", form);
      console.log("Registration successful");
      // After successful registration, switch to login tab
      onSwitchToLogin();
    } catch (err) {
      console.error("Registration error:", err);
      setError("Registration failed. Try again.");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">
        Create Your Account
      </h2>
      {error && (
        <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          type="submit"
          className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Register
        </button>
      </form>
      <p className="mt-4 text-sm text-center text-slate-600">
        Already have an account?{" "}
        <button
          onClick={onSwitchToLogin}
          className="text-indigo-600 hover:text-indigo-700 font-medium"
        >
          Login
        </button>
      </p>
    </div>
  );
}