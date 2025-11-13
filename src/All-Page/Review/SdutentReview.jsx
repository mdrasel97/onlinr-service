// StudentReview.jsx
import React, { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";

const StudentReview = () => {
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

    fetchSheets();
  }, []);

  return (
    <div className="min-h-screen p-6 font-inter bg-gradient-to-b from-indigo-50 to-gray-100">
      <h2 className="text-4xl font-bold text-indigo-700 mb-10 text-center">
        Branch Reviews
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
              className="bg-white border border-gray-200 shadow-lg rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold">
                  {sheet.name ? sheet.name.charAt(0).toUpperCase() : "?"}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {sheet.name || "Anonymous"}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {new Date(
                      sheet.timestamp || Date.now()
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Review text */}
              <p className="text-gray-700 mb-4 leading-relaxed">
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

export default StudentReview;
