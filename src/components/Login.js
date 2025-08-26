import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/axiosConfig";

export default function Login({ onSwitchToRegister }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  console.log("Login component rendered");

  // Redirect logged-in users to /mybooks
  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("Login useEffect - token:", token);
    if (token) {
      console.log("Token found, redirecting to /mybooks");
      navigate("/mybooks", { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    console.log("Input changed:", e.target.name, e.target.value);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    console.log("Submitting login form with:", form);
    
    try {
      const res = await api.post("/auth/login", form);
      console.log("Login successful:", res.data);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username);
      localStorage.setItem("email", res.data.email);
      navigate("/mybooks", { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid username or password");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">
        Login to Your Account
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
          Login
        </button>
      </form>
      <p className="mt-4 text-sm text-center text-slate-600">
        Don't have an account?{" "}
        <button
          onClick={onSwitchToRegister}
          className="text-indigo-600 hover:text-indigo-700 font-medium"
        >
          Register
        </button>
      </p>
    </div>
  );
}