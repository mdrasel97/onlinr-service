// BranchMessage.jsx
import React, { useState, useEffect } from "react";

const BranchMessage = () => {
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSheets = async () => {
      try {
        const res = await fetch("https://work-two-one.vercel.app/api/OMRSheet");
        const result = await res.json();
        if (result.success) {
          setSheets(result.data);
        } else {
          console.error("Failed to fetch:", result.error);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSheets();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this suggestion?"))
      return;

    try {
      const res = await fetch(
        `https://work-two-one.vercel.app/api/OMRSheet/${id}`,
        {
          method: "DELETE",
        }
      );
      const result = await res.json();
      if (result.success) {
        setSheets((prev) => prev.filter((sheet) => sheet._id !== id));
        alert("Suggestion deleted!");
      } else {
        alert("Failed to delete: " + result.error);
      }
    } catch (err) {
      console.error("Error deleting suggestion:", err);
    }
  };

  return (
    <div className="min-h-screen p-6  font-inter">
      <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
        Contact admin in emergency
      </h2>

      {loading ? (
        <p className="text-center text-gray-300">Loading suggestions...</p>
      ) : sheets.length === 0 ? (
        <p className="text-center text-gray-300">No suggestions yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sheets.map((sheet) => (
            <div
              key={sheet._id}
              className="bg-gray-800 p-5 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 flex flex-col h-full"
            >
              <h3 className="text-xl font-semibold text-indigo-400 mb-2">
                {sheet.name || "N/A"}
              </h3>
              <p className="text-gray-300 mb-1">
                <strong>Email:</strong> {sheet.email || "N/A"}
              </p>
              <p className="text-gray-300 mb-1">
                <strong>Phone:</strong> {sheet.phone || "N/A"}
              </p>
              <p className="text-gray-300 mb-3 flex-grow">
                <strong>Suggestion:</strong> {sheet.suggestion || "N/A"}
              </p>
              <p className="text-gray-500 text-sm mb-3">
                Submitted:{" "}
                {new Date(sheet.timestamp || Date.now()).toLocaleString()}
              </p>
              <button
                onClick={() => handleDelete(sheet._id)}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-300 w-full mt-auto"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BranchMessage;
