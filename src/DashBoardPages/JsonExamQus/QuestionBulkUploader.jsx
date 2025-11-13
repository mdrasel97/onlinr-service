import React, { useState } from 'react';
import useAxiosSecure from '../../CustomHooks/useAxios'; 

export default function QuestionBulkUploader() {
  const [jsonInput, setJsonInput] = useState('');
  const [message, setMessage] = useState('');
  const axiosSecure = useAxiosSecure(); 

  // Function to handle the upload
  const handleBulkUpload = async () => {
    setMessage(''); // Clear previous messages
    
    // 1. Validate and Parse JSON Input
    let questionsArray;
    try {
      // Attempt to parse the user's pasted string into a JavaScript array
      questionsArray = JSON.parse(jsonInput); 
      
      if (!Array.isArray(questionsArray) || questionsArray.length === 0) {
        setMessage("Error: Input must be a non-empty JSON array of questions.");
        return;
      }
      
      // OPTIONAL: Add deeper validation here to ensure each object has 'question', 'options', and 'answer' fields.
      
    } catch (e) {
      setMessage("Error: Invalid JSON format. Please check syntax.");
      return;
    }

    // 2. Send Data to the Backend
    try {
      // Use the dedicated bulk POST endpoint
      const response = await axiosSecure.post(
        '/bulk', 
        questionsArray // Sending the parsed array as the body
      );
      
      // Assuming the backend returns the count of added questions
      const count = response.data.insertedCount || questionsArray.length;
      setMessage(`✅ Success! Successfully added ${count} new questions to the database.`);
      setJsonInput(''); // Clear the textarea on success
      
      // Optional: Trigger a state update in a parent component to refresh the question list
      
    } catch (error) {
      console.error('Bulk Upload Failed:', error.response?.data || error);
      setMessage(`❌ Failed to add questions: ${error.response?.data?.message || 'Server error.'}`);
    }
  };

  // --- Styling based on your preferences ---
  const buttonClasses = 
    "mt-4 w-full py-3 bg-indigo-600 text-gray-100 rounded-lg font-semibold hover:bg-indigo-700 transition duration-150 ease-in-out shadow-lg shadow-indigo-500/50";
  const textareaClasses = 
    "w-full p-4 rounded-lg bg-gray-900 border border-gray-700 text-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition";

  return (
    <div className="p-8 bg-gray-800 bg-opacity-80 backdrop-blur-sm rounded-xl border border-gray-700 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-pink-400 mb-4 border-b border-indigo-500 pb-2">Bulk Question Upload</h2>
      <p className="text-gray-300 mb-4">Paste your array of JSON question objects below.</p>
      
      <textarea
        value={jsonInput}
        onChange={(e) => setJsonInput(e.target.value)}
        placeholder='Paste JSON array here, e.g. [{"question": "...", "options": ["..."], "answer": "..."}]'
        rows="15"
        className={textareaClasses}
      />
      
      <button 
        onClick={handleBulkUpload} 
        disabled={!jsonInput.trim()}
        className={buttonClasses}
      >
        Upload Questions to Database
      </button>

      {message && (
        <div className={`mt-4 p-3 rounded ${message.startsWith('Error') ? 'bg-red-900 text-red-300' : 'bg-green-900 text-green-300'}`}>
          {message}
        </div>
      )}
    </div>
  );
}