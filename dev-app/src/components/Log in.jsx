import React, { useState } from "react";

export default function LoginForm({ switchToRegister }) {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Attempt:", loginData);
    alert("Login successful!");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md w-80"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-700 dark:text-gray-100">
          Login
        </h2>

        <input
          type="username"
          name="user"
          placeholder="Username"
          value={loginData.email}
          onChange={handleChange}
          className="w-full mb-4 p-2 border rounded-md focus:ring-2 focus:ring-blue-400"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter your password here"
          value={loginData.password}
          onChange={handleChange}
          className="w-full mb-6 p-2 border rounded-md focus:ring-2 focus:ring-blue-400"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded-md hover:bg-green-700 transition"
        >
          Login
        </button>

        {/* 🔗 Switch to Register */}
        <p className="text-center mt-4">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={switchToRegister}
            className="text-blue-500 underline hover:text-blue-700"
          >
            Register here
          </button>
        </p>
      </form>
    </div>
  );
}