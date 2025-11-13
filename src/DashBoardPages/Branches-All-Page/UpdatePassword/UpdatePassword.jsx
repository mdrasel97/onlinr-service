import React, { useState } from "react";

// --- Simple UI Components (Tailwind-based) ---

const Card = ({ children, className = "" }) => (
  <div
    className={`bg-gray-800 border border-gray-500 rounded-xl shadow-2xl p-6 ${className}`}
  >
    {children}
  </div>
);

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
      className="block mb-2 font-semibold text-gray-100 text-sm"
    >
      {label}
    </label>
    <input
      type={type}
      id={id}
      name={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full p-3 border border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-200"
    />
  </div>
);

const Button = ({ children, onClick, disabled, className = "" }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    type="submit"
    className={`w-full py-3 mt-4 text-white font-bold rounded-lg transition-colors duration-300 ${
      disabled
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg"
    } ${className}`}
  >
    {children}
  </button>
);

// --- Main Design Component ---

const UpdatePasswordDesign = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" }); // type: 'success', 'error', 'loading'
  const [isUpdating, setIsUpdating] = useState(false);

  // Dummy handler just for design/UI
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsUpdating(true);
    setMessage({ text: "Updating password...", type: "loading" });

    setTimeout(() => {
      setIsUpdating(false);
      setMessage({ text: "Password successfully updated!", type: "success" });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }, 1500);
  };

  const messageStyle = {
    loading: "bg-yellow-100 text-yellow-800",
    success: "bg-green-100 text-green-800",
    error: "bg-red-100 text-red-800",
  };

  return (
    <div className="min-h-screen  p-4 flex justify-center items-start pt-12 font-inter">
      <Card className="w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-gray-500 text-center mb-6">
          Update Your Password
        </h2>

        <form onSubmit={handleSubmit}>
          <InputField
            label="Current Password"
            id="currentPassword"
            type="password"
            placeholder="Enter your current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required={true}
          />

          <InputField
            label="New Password (min 6 characters)"
            id="newPassword"
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required={true}
          />

          <InputField
            label="Confirm New Password"
            id="confirmPassword"
            type="password"
            placeholder="Re-enter new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required={true}
          />

          <Button disabled={isUpdating}>
            {isUpdating ? "Updating..." : "Change Password"}
          </Button>
        </form>

        {message.text && (
          <div
            className={`mt-5 p-3 rounded-lg text-center font-semibold ${
              messageStyle[message.type] || "bg-white text-gray-800"
            }`}
          >
            {message.text}
          </div>
        )}
      </Card>
    </div>
  );
};

export default UpdatePasswordDesign;
