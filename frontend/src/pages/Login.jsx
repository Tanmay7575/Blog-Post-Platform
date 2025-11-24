import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as apiClient from "../apiClient";
import { useAppContext } from "../context/AuthContext";

const Login = () => {
  const [user, setUser] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const {refetchToken}=useAppContext();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiClient.loginUser(user);
      alert("Login Successful");
       refetchToken();
      navigate("/");
    } catch (err) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-sm border border-gray-600 rounded-md p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-center mb-6 text-gray-800">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="text-gray-600 text-sm">Email</label>
            <input
              type="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:border-gray-500"
              placeholder="Enter Email"
              required
            />
          </div>

          <div>
            <label className="text-gray-600 text-sm">Password</label>
            <input
              type="password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:border-gray-500"
              placeholder="Enter Password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-2 rounded-md hover:bg-blue-800 transition cursor-pointer"
          >
            Login
          </button>
        </form>
           <div className='flex gap-4'>
              <Link to="/Register" className='font-bold underline text-blue-900'>Register Here</Link>
            <Link to="/forgot-password" className='font-bold underline text-blue-900'>Forgot-password</Link>
          </div>
      </div>
    </div>
  );
};

export default Login;

