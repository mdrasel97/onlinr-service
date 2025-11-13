import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

// Base URL for the API
const API_URL = "https://work-two-one.vercel.app/subjectAdder";

const SubjectAdder = () => {
  const [newSubject, setNewSubject] = useState("");
  const [message, setMessage] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSubjects = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(API_URL);
      setSubjects(response.data);
      setMessage("");
    } catch (error) {
      console.error("Error fetching subjects:", error);
      setMessage("Failed to load subjects.");
      setSubjects([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSubjects();
  }, [fetchSubjects]);

  const handleAddSubject = async (e) => {
    e.preventDefault();
    if (!newSubject.trim()) {
      setMessage("Subject name cannot be empty.");
      return;
    }

    try {
      const response = await axios.post(API_URL, {
        name: newSubject.trim(),
      });

      if (response.data.acknowledged) {
        setMessage(`'${newSubject.trim()}' added successfully.`);
        setNewSubject("");
        fetchSubjects();
      } else {
        setMessage("Subject not added. Server response was unusual.");
      }
    } catch (error) {
      console.error("Error adding subject:", error);
      setMessage(error.response?.data?.message || "Failed to add subject.");
    }
  };

  const handleDeleteSubject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this subject?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);

      setMessage("Subject deleted successfully.");
      fetchSubjects();
    } catch (error) {
      console.error("Error deleting subject:", error);
      setMessage(error.response?.data?.message || "Failed to delete subject.");
    }
  };

  // Tailwind Classes from your saved preferences for a sleek look
  const paperClass =
    "max-w-xl mx-auto p-6 bg-gray-800 bg-opacity-80 backdrop-blur-sm text-gray-100 rounded-xl shadow-2xl border border-gray-700";
  const buttonClass =
    "w-full px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150";
  const deleteButtonClass =
    "px-3 py-1 text-sm text-white bg-pink-500 rounded hover:bg-pink-600 transition duration-150";
  const inputClass =
    "mt-1 block w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200";
  const tableHeaderClass =
    "px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider";
  // Updated table cell class to handle truncation and responsiveness
  const tableCellClass =
    "px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-300";
  const nameCellClass =
    "px-6 py-4 text-sm font-medium text-gray-200 truncate max-w-[10rem] md:max-w-none";

  return (
    <div className="bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className={paperClass + " mb-8"}>
        <h2 className="text-3xl font-extrabold mb-6 text-center text-indigo-400">
          Subject Management
        </h2>

        {/* --- Add Subject Form --- */}
        <h3 className="text-xl font-semibold mb-4 text-gray-200">
          Add New Subject
        </h3>
        <form onSubmit={handleAddSubject} className="space-y-4 mb-8">
          <div>
            <label
              htmlFor="subjectName"
              className="block text-sm font-medium text-gray-400"
            >
              Subject Name
            </label>
            <input
              type="text"
              id="subjectName"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              className={inputClass}
              placeholder="e.g., Algorithms and Data Structures"
              required
            />
          </div>
          <button type="submit" className={buttonClass}>
            Add Subject
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-sm font-medium text-indigo-400">
            {message}
          </p>
        )}
      </div>

      {/* --- Subject List Table --- */}
      <div className={paperClass}>
        <h3 className="text-xl font-semibold mb-4 text-gray-200">
          Existing Subjects
        </h3>

        {isLoading && (
          <p className="text-center text-indigo-400">Loading subjects...</p>
        )}

        {!isLoading && subjects.length === 0 && (
          <p className="text-center text-gray-400">
            No subjects found. Add one above!
          </p>
        )}

        {!isLoading && subjects.length > 0 && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-900">
                <tr>
                  <th scope="col" className={tableHeaderClass}>
                    Subject Name
                  </th>
                  <th scope="col" className={tableHeaderClass + " text-right"}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-gray-800 divide-y divide-gray-700">
                {subjects.map((subject) => (
                  <tr key={subject._id}>
                    {/* The `truncate` and `max-w` classes are added here */}
                    <td className={nameCellClass}>{subject.name}</td>
                    <td className={tableCellClass + " text-right"}>
                      <button
                        onClick={() => handleDeleteSubject(subject._id)}
                        className={deleteButtonClass}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubjectAdder;
