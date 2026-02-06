"use client";
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setMessage("");

  try {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, college }),
    });

    const data = await res.json();
    setMessage(data.message);
  } catch (error) {
    setMessage("❌ Registration failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4">
      {/* Card */}
      <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8">
        {/* Header */}
        <h1 className="text-3xl font-extrabold text-center text-indigo-600">
          Tech Event 2026 🚀
        </h1>
        <p className="text-center text-gray-600 mt-2 mb-8">
          Register now & level up your skills
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="mt-1 w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-indigo-300"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              placeholder="john@email.com"
              className="mt-1 w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-purple-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* College */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              College Name
            </label>
            <input
              type="text"
              placeholder="ABC Engineering College"
              className="mt-1 w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-pink-300"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              required
            />
          </div>

          {/* Button */}
          <button
            disabled={loading}
            className={`w-full py-3 rounded-xl font-bold text-white transition-all
              ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:scale-105 hover:shadow-lg"
              }`}
          >
            {loading ? "Registering..." : "Register Now 🎉"}
          </button>
        </form>

        {/* Success Message */}
        {message && (
          <p className="text-green-600 text-center mt-6 font-semibold animate-pulse">
            ✅ {message}
          </p>
        )}
      </div>
    </div>
  );
}


