import  { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AuthContext";
import * as apiClient from "../apiClient";

const Register = () => {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const redirectPath = searchParams.get("redirect") || "/";
  const { refetchToken } = useAppContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiClient.registerUser(user);
      alert("Registered Successfully!");
      refetchToken();
      navigate(redirectPath, { replace: true });
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-sm border border-gray-600 rounded-md p-6 shadow-sm">
        
        <h1 className="text-2xl font-semibold text-center mb-6 text-gray-800">
          Register
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="text-gray-600 text-sm">Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:border-gray-500"
              required
            />
          </div>

          <div>
            <label className="text-gray-600 text-sm">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:border-gray-500"
              required
            />
          </div>

          <div>
            <label className="text-gray-600 text-sm">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:border-gray-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
          >
            Register
          </button>

        </form>
      </div>
    </div>
  );
};

export default Register;
