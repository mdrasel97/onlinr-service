import React, { useState } from "react";

const Card = ({ children, className = "" }) => (
  <div
    className={`bg-gray-800 border border-gray-700 rounded-xl shadow-2xl p-6 ${className}`}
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
      className="block mb-2 font-semibold text-gray-400 text-sm"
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
        className="w-full p-3 border border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-200"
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
        className="w-full p-3 border border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-200"
      />
    )}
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
        : "bg-green-600 hover:bg-green-700 shadow-md hover:shadow-lg"
    } ${className}`}
  >
    {children}
  </button>
);

// --- Main App Component (Console Only) ---
const AdminMessageOMRSheet = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    suggestion: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const res = await fetch(
        "https://work-two-one.vercel.app/api/AdminMessageOMRSheet",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();
      console.log("Saved to MongoDB:", result);
      alert(
        "Success! Your submission has been received. Please wait for the admin."
      );
      setFormData({ name: "", email: "", phone: "", suggestion: "" });
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  return (
    <div className="min-h-screen  text-white p-4 flex justify-center items-start pt-12 font-inter">
      <Card className="w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-gray-500 text-center mb-6">
          Branch Message Board
        </h2>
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

          {/* <InputField */}
          {/* // label="Email (Optional)" */}
          {/* // id="email" */}
          {/* // name="email" */}
          {/* // type="email" */}
          {/* // placeholder="example@domain.com" */}
          {/* // value={formData.email} */}
          {/* // onChange={handleInputChange} */}
          {/* //   /> */}

          {/* <InputField */}
          {/* // label="Phone Number (Optional)" */}
          {/* // id="phone" */}
          {/* // name="phone" */}
          {/* // type="tel" */}
          {/* // placeholder="(123) 456-7890" */}
          {/* // value={formData.phone} */}
          {/* // onChange={handleInputChange} */}
          {/* //   /> */}

          <InputField
            label="Your Suggestion (Required)"
            id="suggestion"
            name="suggestion"
            type="textarea"
            placeholder="How can we improve the exam or system?"
            value={formData.suggestion}
            onChange={handleInputChange}
            required={true}
          />

          <Button>Submit Suggestion</Button>
        </form>
      </Card>
    </div>
  );
};

export default AdminMessageOMRSheet;
