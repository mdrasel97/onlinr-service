import React, { useState } from "react";
import {
  FaPaperPlane,
  FaUser,
  FaEnvelope,
  FaExclamationCircle,
  FaCheckCircle,
  FaTag,
} from "react-icons/fa"; // Added icons

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // 'idle', 'loading', 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      // NOTE: Ensure this endpoint is correct for your backend server!
      const response = await fetch(
        "https://work-two-one.vercel.app/api/send-email",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" }); // Clear form
      } else {
        const data = await response.json();
        setStatus(`error: ${data.message || "Server error"}`);
      }
    } catch (error) {
      console.error("Email submission error:", error);
      setStatus("error: Network error. Please try again later.");
    }
  };

  // Themed Input Class (Light background, dark text, Cyan focus ring)
  const InputClass =
    "w-full p-4 pl-12 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:ring-4 focus:ring-indigo-300 focus:border-indigo-500 shadow-sm transition duration-300";

  // Themed Button Class (Primary Accent Cyan)
  const ButtonClass =
    "w-full px-6 py-4 text-xl font-bold rounded-full text-white bg-indigo-600 hover:bg-indigo-700 transition duration-300 shadow-lg flex items-center justify-center";

  return (
    // Background: Light Gray BG
    <div className="bg-white min-h-screen py-16 px-4 flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto">
        {/* Header Text */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900">
            Get in <span className="text-indigo-600">Touch</span>
          </h1>
          <p className="mt-3 text-gray-600 text-xl">
            We're here to help! Send us a message below.
          </p>
        </header>

        {/* Form Container: Clean White Card, Rounded, Shadow */}
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl border-t-8 border-indigo-600">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Input */}
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-500" />
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={InputClass}
                />
              </div>

              {/* Email Input */}
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-500" />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={InputClass}
                />
              </div>
            </div>

            {/* Subject Input */}
            <div className="relative">
              <FaTag className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-500" />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className={InputClass}
              />
            </div>

            {/* Message Textarea */}
            <textarea
              name="message"
              rows="6"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              className={InputClass + " resize-none h-auto !pl-4"} // Removed left padding for textarea
            ></textarea>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "loading"}
              className={
                ButtonClass +
                (status === "loading" ? " opacity-60 cursor-not-allowed" : "")
              }
            >
              {status === "loading" ? (
                <>
                  <div className="w-5 h-5 border-2 border-t-2 border-white border-t-transparent animate-spin rounded-full mr-3"></div>
                  Sending...
                </>
              ) : (
                <>
                  <FaPaperPlane className="mr-3" />
                  Send Message
                </>
              )}
            </button>

            {/* Status Messages */}
            {status === "success" && (
              <p className="mt-4 text-center text-lg font-bold text-green-600 flex items-center justify-center">
                <FaCheckCircle className="mr-2" />
                Your message has been sent successfully! We'll get back to you
                soon.
              </p>
            )}
            {status.startsWith("error") && (
              <p className="mt-4 text-center text-lg font-bold text-red-600 flex items-center justify-center">
                <FaExclamationCircle className="mr-2" />
                Submission failed:{" "}
                {status.split(": ")[1] || "Please check your connection."}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
