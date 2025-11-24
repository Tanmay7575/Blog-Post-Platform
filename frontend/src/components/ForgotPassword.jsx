import { useState } from "react";
import * as apiClient from "../apiClient";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [link, setLink] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await apiClient.forgotPassword(email);
      setLink(response.link);
      setMessage("Reset link generated — Click here to view");
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md border border-gray-300 rounded-md p-6 shadow-sm">

        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
          Forgot Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="text-sm text-gray-600">
              Enter your email address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:border-gray-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-900 text-white py-2 rounded-md transition ${
              loading ? "opacity-60 cursor-not-allowed" : "hover:bg-blue-700 cursor-pointer"
            }`}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="block text-center mt-4 text-sm text-green-600 underline"
          >
            {message}
          </a>
        )}

      </div>
    </div>
  );
};

export default ForgotPassword;
