// In your React component (e.g., NIDCard.js)
import React, { useState } from "react";

const NIDCard = ({ student }) => {
  // 1. Add loading state
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    // 2. Start loading
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://work-two-one.vercel.app/api/generate-NIDCard",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(student),
        }
      );

      // Note: Updated the error message and download filename to be specific to NID Card
      if (!response.ok) throw new Error("Failed to generate NID Card");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      // Trigger download
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `NIDCard_${student.studentName}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("❌ Network Error:", error);
      // Note: Updated alert message to be specific to NID Card
      alert("Could not download the NID Card. Please try again.");
    } finally {
      // 3. Stop loading in all cases (success or failure)
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={isLoading} // Disable the button while loading
      className={`
        px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 
        flex items-center justify-center space-x-2 w-full
        ${
          isLoading
            ? // Disabled state using dark gray theme (bg-gray-900)
              "bg-gray-900 text-gray-400 cursor-not-allowed"
            : // Active state using indigo accent color (bg-indigo-600)
              "bg-indigo-600 hover:bg-indigo-700 text-gray-100 shadow-lg shadow-indigo-500/50"
        }
      `}
    >
      {isLoading ? (
        <>
          {/* Loading Spinner using text-indigo-400 for accent color */}
          <svg
            className="animate-spin h-5 w-5 text-indigo-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <span>Generating...</span>
        </>
      ) : (
        <span>NID Card</span>
      )}
    </button>
  );
};

export default NIDCard;
