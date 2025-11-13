// StudentReview.jsx
import React, { useState, useEffect } from "react";
import { MessageCircle, Trash2 } from "lucide-react";
import Swal from "sweetalert2";

const StudentReviewAdmin = () => {
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSheets = async () => {
    try {
      const res = await fetch(
        "https://work-two-one.vercel.app/api/ExamSuggestion"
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

  useEffect(() => {
    fetchSheets();
  }, []);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await fetch(
          `https://work-two-one.vercel.app/api/ExamSuggestion/${id}`,
          { method: "DELETE" }
        );
        const result = await res.json();
        if (result.success) {
          Swal.fire("Deleted!", "Review has been deleted.", "success");
          fetchSheets(); // Refresh the list
        } else {
          Swal.fire("Error!", result.error || "Failed to delete.", "error");
        }
      } catch (err) {
        console.error(err);
        Swal.fire("Error!", "Something went wrong.", "error");
      }
    }
  };

  return (
    <div className="min-h-screen p-6 font-inter bg-gradient-to-b ">
      <h2 className="text-4xl font-bold text-indigo-700 mb-10 text-center">
        ✨ Branch Reviews ✨
      </h2>

      {loading ? (
        <p className="text-center text-gray-500 animate-pulse">
          Loading reviews...
        </p>
      ) : sheets.length === 0 ? (
        <p className="text-center text-gray-500 italic">
          No reviews yet. Be the first to give feedback!
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sheets.map((sheet) => (
            <div
              key={sheet._id}
              className="bg-gray-600 border border-gray-200 shadow-lg rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold">
                    {sheet.name ? sheet.name.charAt(0).toUpperCase() : "?"}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {sheet.name || "Anonymous"}
                    </h3>
                    <p className="text-sm text-white">
                      {new Date(
                        sheet.timestamp || Date.now()
                      ).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(sheet._id)}
                  className="text-red-500 hover:text-red-700"
                  title="Delete review"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {/* Review text */}
              <p className="text-white mb-4 leading-relaxed">
                <MessageCircle className="inline-block w-4 h-4 mr-2 text-indigo-500" />
                {sheet.suggestion || "No suggestion provided."}
              </p>

              {/* Footer */}
              <div className="flex justify-end">
                <span className="text-xs text-gray-400">
                  Submitted at{" "}
                  {new Date(sheet.timestamp || Date.now()).toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentReviewAdmin;
