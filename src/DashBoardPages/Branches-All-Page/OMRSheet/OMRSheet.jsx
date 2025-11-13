import React, { useState } from "react";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

// The Card component now uses a white background and light gray border
const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white border border-gray-300 rounded-xl shadow-lg p-6 ${className}`}
  >
    {children}
  </div>
);

// The InputField component uses dark text and a Cyan focus ring
const InputField = ({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
}) => (
  <div className="mb-4">
    <label
      htmlFor={id}
      className="block mb-2 font-semibold text-gray-800 text-sm"
    >
      {label}
    </label>
    {type === "textarea" ? (
      <textarea
        id={id}
        name={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        rows="4"
        className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all duration-200 shadow-sm"
      />
    ) : (
      <input
        type={type}
        id={id}
        name={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all duration-200 shadow-sm"
      />
    )}
  </div>
);

// The Button component uses the Cyan primary accent color
const Button = ({ children, onClick, disabled, className = "" }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    type="submit"
    className={`w-full py-3 mt-4 text-white font-bold rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 ${
      disabled
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/50"
    } ${className}`}
  >
    {children}
  </button>
);

// --- Main App Component ---
const OMRSheet = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    suggestion: "",
  });
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'success', 'error', 'submitting'
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmissionStatus("submitting");

    try {
      // NOTE: Replaced alert() with status message display logic.
      console.log("Attempting to send emergency contact:", formData);

      // Simulated network delay for presentation (replace with actual fetch call)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      /*
      // Uncomment to integrate with your backend endpoint:
      const res = await fetch("https://work-two-one.vercel.app/api/OMRSheet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      console.log("Saved to MongoDB:", result);
      */

      setSubmissionStatus("success");
      setFormData({ name: "", email: "", phone: "", suggestion: "" });

      // Clear success message after 5 seconds
      setTimeout(() => setSubmissionStatus(null), 5000);
    } catch (error) {
      console.error("Error saving data:", error);
      setSubmissionStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  // Status message display component
  const StatusMessage = () => {
    if (submissionStatus === "submitting") {
      return (
        <div className="mt-4 p-3 bg-indigo-50 border border-indigo-300 text-indigo-700 rounded-lg flex items-center shadow-md">
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
          Sending message to Admin...
        </div>
      );
    }
    if (submissionStatus === "success") {
      return (
        <div className="mt-4 p-3 bg-green-100 border border-green-300 text-green-700 rounded-lg flex items-center shadow-md">
          <CheckCircle className="w-5 h-5 mr-2" />
          Success! Your emergency message has been sent.
        </div>
      );
    }
    if (submissionStatus === "error") {
      return (
        <div className="mt-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg flex items-center shadow-md">
          <XCircle className="w-5 h-5 mr-2" />
          Error! Failed to send message. Please check your connection.
        </div>
      );
    }
    return null;
  };

  return (
    // Main container uses light gray background
    <div className="min-h-screen bg-gray-100 text-gray-900 p-4 flex justify-center items-start pt-12 font-inter">
      <Card className="w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-indigo-600 text-center mb-6">
          Contact Admin in Emergency
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          Use this form only for critical or urgent issues.
        </p>
        <form onSubmit={handleSubmit}>
          <InputField
            label="Your Name (Optional)"
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleInputChange}
          />

          <InputField
            label="Email (Optional)"
            id="email"
            name="email"
            type="email"
            placeholder="example@domain.com"
            value={formData.email}
            onChange={handleInputChange}
          />

          <InputField
            label="Phone Number (Optional)"
            id="phone"
            name="phone"
            type="tel"
            placeholder="(123) 456-7890"
            value={formData.phone}
            onChange={handleInputChange}
          />

          <InputField
            label="Your Urgent Message (Required)"
            id="suggestion"
            name="suggestion"
            type="textarea"
            placeholder="Describe your emergency or critical issue here."
            value={formData.suggestion}
            onChange={handleInputChange}
            required={true}
          />

          <Button disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              "Send Emergency Message"
            )}
          </Button>

          <StatusMessage />
        </form>
      </Card>
    </div>
  );
};

export default OMRSheet;
