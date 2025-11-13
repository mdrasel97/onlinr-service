import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import useAuth from "../../CustomHooks/useAuth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "" });

  const { signInUser } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = { email: "", password: "" };
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) nextErrors.email = "Email is required";
    else if (!emailPattern.test(email))
      nextErrors.email = "Enter a valid email";

    if (!password) nextErrors.password = "Password is required";
    else if (password.length < 6) nextErrors.password = "Min 6 characters";

    setErrors(nextErrors);
    return !nextErrors.email && !nextErrors.password;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const userCredential = await signInUser(email, password);
      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: `Welcome back ${userCredential.user.email}`,
        // Using Cyan for the success confirmation button
        confirmButtonColor: "#0891b2", // Tailwind 'indigo-600'
      });
      navigate("/"); // Redirect to home
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.message,
        // Using Amber for the error confirmation button (as a secondary or contrasting accent)
        confirmButtonColor: "#f59e0b", // Tailwind 'amber-500'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // Updated BG: bg-gray-100
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <motion.div
        // Updated Card: bg-white, Text: Dark Gray, Shadow/Border adjusted for light mode
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-200"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-4">
          {/* Primary Accent: text-indigo-600 */}
          Welcome Back
        </h1>
        <p className="text-center text-gray-600 mb-6">
          {/* Text: text-gray-600 */}
          Sign in to continue
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            {/* Text: text-gray-900 */}
            <label className="text-gray-900 block mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              // Input styling adjusted for light mode: White BG, Dark Text, Cyan focus ring
              className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-600 transition border-gray-300 bg-white text-gray-900 ${
                errors.email ? "border-red-500" : ""
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative ">
            {/* Text: text-gray-900 */}
            <label className="text-gray-900 block mb-1">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              // Input styling adjusted for light mode: White BG, Dark Text, Cyan focus ring
              className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-600 transition border-gray-300 bg-white text-gray-900 ${
                errors.password ? "border-red-500 " : ""
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              // Text: text-gray-600, Hover: text-gray-900
              className="absolute right-3 top-13 transform -translate-y-1/2 text-gray-600 hover:text-gray-900"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            // Primary Accent: bg-indigo-600, hover:bg-indigo-700
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold transition shadow-md shadow-indigo-200"
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600 text-sm">
          {/* Text: text-gray-600 */}
          Don't have an account?{" "}
          <NavLink
            to="/Register"
            // Primary Accent: text-indigo-600
            className="text-indigo-600 hover:underline hover:text-indigo-700"
          >
            Sign up
          </NavLink>
        </p>
      </motion.div>
    </div>
  );
}
