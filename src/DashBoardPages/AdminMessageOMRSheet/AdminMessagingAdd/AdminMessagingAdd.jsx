// BranchMessage.jsx
import React, { useState, useEffect } from "react";
import { Loader2, Trash2 } from "lucide-react";

const AdminMessagingAdd = () => {
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSheets = async () => {
      try {
        const res = await fetch(
          "https://work-two-one.vercel.app/api/AdminMessageOMRSheet"
        );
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
        `https://work-two-one.vercel.app/api/AdminMessageOMRSheet/${id}`,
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
    <div className="min-h-screen text-gray-200">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-indigo-400 mb-2">
          Admin Messaging
        </h2>
        <p className="text-gray-400 text-sm">
          View and manage messages submitted to admin.
        </p>
      </div>

      {/* Loading / Empty / Data */}
      {loading ? (
        <div className="flex justify-center items-center h-64 gap-3">
          <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
          <span className="text-gray-300">Loading suggestions...</span>
        </div>
      ) : sheets.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-400 text-lg">No suggestions yet 📭</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sheets.map((sheet) => (
            <div
              key={sheet._id}
              className="bg-gray-800/80 backdrop-blur-lg border border-gray-700 p-6 rounded-2xl shadow-lg hover:shadow-indigo-600/40 transition-all duration-300 flex flex-col h-full"
            >
              <h3 className="text-xl font-semibold text-indigo-400 mb-3">
                {sheet.name || "N/A"}
              </h3>

              <p className="text-gray-300 mb-4 flex-grow whitespace-pre-wrap">
                <strong>Suggestion:</strong> {sheet.suggestion || "N/A"}
              </p>

              <p className="text-gray-500 text-sm mb-4">
                Submitted:{" "}
                {new Date(sheet.timestamp || Date.now()).toLocaleString()}
              </p>

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(sheet._id)}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold transition duration-300 mt-auto"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="text-center mt-10 text-gray-500 text-sm">
        © {new Date().getFullYear()} Admin Messaging System. All rights
        reserved.
      </div>
    </div>
  );
};

export default AdminMessagingAdd;
