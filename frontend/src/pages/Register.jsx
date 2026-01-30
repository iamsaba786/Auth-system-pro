import React, { useState } from "react";
import { Link } from "react-router-dom";
import { UserData } from "../context/UserContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { registerUser } = UserData();

  const submitHandler = (e) => {
    e.preventDefault();
    registerUser(name, email, password);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#1e293b]">
      <div className="bg-[#0f172a] p-8 rounded-2xl border border-slate-700 w-full max-w-md transform transition-all">
        <h2 className="text-3xl font-bold mb-1 text-center text-white tracking-tight">
          Create Account
        </h2>
        <p className="text-slate-400 text-center mb-8 text-sm">
          Join us today!
        </p>

        <form onSubmit={submitHandler} className="space-y-5">
          <div>
            <label className="block text-slate-200 text-sm font-medium mb-1 ml-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-3 bg-[#1e293b] border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition duration-200"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-slate-200 text-sm font-medium mb-1 ml-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full px-4 py-3 bg-[#1e293b] border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition duration-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-slate-200 text-sm font-medium mb-1 ml-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-[#1e293b] border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition duration-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-xl transition duration-300 mt-4 active:scale-95">
            Register
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-700 text-center">
          <p className="text-slate-400 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-cyan-400 font-semibold hover:text-cyan-300 transition underline-offset-4 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
