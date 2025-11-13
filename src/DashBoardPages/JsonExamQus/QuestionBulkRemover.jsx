import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiTrash2, FiCheckSquare, FiSquare } from "react-icons/fi";
import useAxiosSecure from "../../CustomHooks/useAxios";


// --- Styling (Based on your saved preferences) ---
const cardClasses =
  "bg-gray-800 bg-opacity-80 backdrop-blur-md rounded-xl border-2 border-indigo-500 shadow-2xl shadow-indigo-950/50 p-6 w-full max-w-5xl mx-auto";
const buttonClasses =
  "px-6 py-2 rounded-lg font-semibold transition duration-150 ease-in-out shadow-lg";

export default function QuestionBulkRemover() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // State to hold the IDs of the selected questions for deletion
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [isDeleting, setIsDeleting] = useState(false);
  const axiosSecure = useAxiosSecure();

  // --- Data Fetching ---
  const fetchQuestions = async () => {
    setLoading(true);
    setError(null);
    try {
      // Using the GET /api/questions/bulk endpoint
      const response = await axiosSecure.get("/bulk");
      // Ensure we handle a potential 404 response with no data
      setQuestions(Array.isArray(response.data) ? response.data : []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching questions:", err);
      setError("Failed to fetch questions. Check the GET /bulk API.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [axiosSecure]);

  // --- Selection Handlers ---

  const handleSelectToggle = (_id) => {
    setSelectedIds((prevIds) => {
      const newIds = new Set(prevIds);
      if (newIds.has(_id)) {
        newIds.delete(_id);
      } else {
        newIds.add(_id);
      }
      return newIds;
    });
  };

  const handleSelectAll = () => {
    if (selectedIds.size === questions.length) {
      setSelectedIds(new Set()); // Deselect all
    } else {
      const allIds = questions.map((q) => q._id);
      setSelectedIds(new Set(allIds)); // Select all
    }
  };

  // --- Bulk Delete Handler ---

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0 || isDeleting) return;

    if (
      !window.confirm(
        `Are you sure you want to delete ${selectedIds.size} questions? This action cannot be undone.`
      )
    ) {
      return;
    }

    setIsDeleting(true);
    setError(null);

    try {
      // Convert Set to Array for the request body
      const idsToDelete = Array.from(selectedIds);

      const response = await axiosSecure.delete("/bulk", {
        // IMPORTANT: DELETE requests with a body must pass the body via the 'data' field in the config object
        data: idsToDelete,
      });

      console.log("Delete successful:", response.data.message);

      // 1. Clear selection
      setSelectedIds(new Set());

      // 2. Refresh the question list
      await fetchQuestions();
    } catch (err) {
      console.error("Bulk deletion failed:", err);
      setError(
        `Deletion failed: ${err.response?.data?.message || err.message}`
      );
    } finally {
      setIsDeleting(false);
    }
  };

  // --- Render Logic ---

  if (loading)
    return (
      <div className="min-h-screen p-8 text-center">
        <p className="text-xl text-indigo-400">Loading questions...</p>
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen p-8 text-center">
        <p className="text-xl text-red-400 p-4 bg-gray-900 rounded border border-red-500">
          {error}
        </p>
      </div>
    );

  return (
    <div className="min-h-screen py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={cardClasses}
      >
        <h2 className="text-3xl font-bold text-pink-400 mb-6 border-b-2 border-indigo-500 pb-3 flex justify-between items-center">
          Bulk Question Remover 🗑️
          <span className="text-lg font-normal text-gray-400">
            Total: {questions.length}
          </span>
        </h2>

        {/* --- Control Panel --- */}
        <div className="flex justify-between items-center mb-6 p-4 bg-gray-950 rounded-lg border border-gray-700">
          <button
            onClick={handleSelectAll}
            className={
              buttonClasses +
              ` text-gray-100 border ${
                selectedIds.size === questions.length
                  ? "bg-indigo-600 border-indigo-500"
                  : "bg-gray-700 border-gray-600 hover:bg-gray-600"
              }`
            }
            disabled={questions.length === 0 || isDeleting}
          >
            {selectedIds.size === questions.length ? (
              <FiCheckSquare className="inline mr-2" />
            ) : (
              <FiSquare className="inline mr-2" />
            )}
            {selectedIds.size === questions.length
              ? "Deselect All"
              : "Select All"}
          </button>

          <button
            onClick={handleBulkDelete}
            className={
              buttonClasses +
              ` ${
                selectedIds.size > 0 && !isDeleting
                  ? "bg-pink-500 hover:bg-pink-600 text-gray-100"
                  : "bg-gray-700 text-gray-400 cursor-not-allowed"
              }`
            }
            disabled={selectedIds.size === 0 || isDeleting}
          >
            {isDeleting ? (
              "Deleting..."
            ) : (
              <>
                <FiTrash2 className="inline mr-2" />
                Remove Selected ({selectedIds.size})
              </>
            )}
          </button>
        </div>

        {/* --- Question List --- */}
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
          {questions.length === 0 ? (
            <p className="text-center text-gray-400 p-10">
              No questions found to manage. Add some via the bulk insert!
            </p>
          ) : (
            questions.map((q, index) => {
              const isSelected = selectedIds.has(q._id);
              return (
                <motion.div
                  key={q._id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex items-start p-4 rounded-lg cursor-pointer transition-all duration-200 border ${
                    isSelected
                      ? "bg-indigo-900 border-indigo-500 shadow-md shadow-indigo-500/30"
                      : "bg-gray-900 border-gray-700 hover:bg-gray-700"
                  }`}
                  onClick={() => handleSelectToggle(q._id)}
                >
                  <span className="text-gray-400 mr-4 font-bold flex-shrink-0 w-6">
                    {index + 1}.
                  </span>

                  <div className="flex-grow text-gray-200">
                    <p className="font-semibold text-gray-100">{q.question}</p>
                    <p className="text-xs text-gray-500 mt-1">ID: {q._id}</p>
                  </div>

                  <div className="flex-shrink-0 ml-4">
                    {isSelected ? (
                      <FiCheckSquare className="w-6 h-6 text-pink-400" />
                    ) : (
                      <FiSquare className="w-6 h-6 text-gray-500" />
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </motion.div>
    </div>
  );
}
