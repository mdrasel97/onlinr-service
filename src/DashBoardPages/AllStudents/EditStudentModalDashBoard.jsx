import React, { useState, useEffect } from "react";
import { FaTrashAlt } from "react-icons/fa";

// Utility function to determine letter grade based on a numerical CGPA value
const getGradeFromCGPA = (cgpa) => {
  const numCGPA = Number(cgpa);
  // Return empty string if input is not a valid number or empty
  if (isNaN(numCGPA) || numCGPA < 0 || numCGPA > 4.00 || cgpa === "") return "";

  // Apply the CGPA-based grading logic
  if (numCGPA >= 4.00) return "A+";
  if (numCGPA >= 3.75) return "A";
  if (numCGPA >= 3.50) return "A-";
  if (numCGPA >= 3.25) return "B+";
  if (numCGPA >= 3.00) return "B";
  if (numCGPA >= 2.75) return "B-";
  if (numCGPA >= 2.50) return "C+";
  if (numCGPA >= 2.25) return "C";
  if (numCGPA >= 2.00) return "D";

  return "F";
};

// ** NEW UTILITY FUNCTION **
// Correctly formats the semester number with its ordinal suffix (1st, 2nd, 3rd, 4th, etc.)
const getOrdinalSemester = (number) => {
  if (number === 1) return "1st";
  if (number === 2) return "2nd";
  if (number === 3) return "3rd";
  // For all others (4th, 5th, 6th, 7th, 8th), 'th' is correct.
  return `${number}th`;
};

export default function EditStudentModalDashBoard({
  isOpen,
  onClose,
  studentData,
  onSave,
}) {
  const initialAcademicRecords = studentData
    ? Array.from({ length: 8 }, (_, i) => {
        // *** UPDATED: Use the new utility function
        const semesterNumber = getOrdinalSemester(i + 1); 
        const existingRecord =
          studentData.academicRecords?.find(
            (rec) => rec.semester === semesterNumber
          ) || {};
        return {
          semester: semesterNumber,
          grade: existingRecord.grade || "",
          mark: existingRecord.mark || "", // 'mark' field is now used for semester CGPA
        };
      })
    : [];

  const calculatedTotalMarks =
    (Number(studentData?.writtenMarks) || 0) +
    (Number(studentData?.vivaMarks) || 0) +
    (Number(studentData?.practicalMark) || 0);

  const [editedData, setEditedData] = useState(() => ({
    ...studentData,
    academicRecords: initialAcademicRecords,
    totalMarks: calculatedTotalMarks,
    fullMark: studentData?.fullMark || "",
    vivaMarks: studentData?.vivaMarks || "",
    writtenMarks: studentData?.writtenMarks || "",
    practicalMark: studentData?.practicalMark || "",
    letterGrade: studentData?.letterGrade || "",
    cgpa: studentData?.cgpa || "",
    subjects: studentData?.subjects || [],
    publicationDate: studentData?.publicationDate || "",
    examinationMonth: studentData?.examinationMonth || "",
    // Initialize the 'session' field
    session: studentData?.session || "",
  }));

  // *** UPDATED: 'name' is now 'names' to hold a multi-line string of subjects
  const [newSubject, setNewSubject] = useState({ names: "", semester: "1st" });

  // Sync state when new studentData prop comes in (Updated Semester Logic)
  useEffect(() => {
    if (studentData) {
      const academicRecords = Array.from({ length: 8 }, (_, i) => {
        // *** UPDATED: Use the new utility function
        const semesterNumber = getOrdinalSemester(i + 1); 
        const existingRecord =
          studentData.academicRecords?.find(
            (rec) => rec.semester === semesterNumber
          ) || {};
        return {
          semester: semesterNumber,
          grade: existingRecord.grade || "",
          mark: existingRecord.mark || "",
        };
      });
      setEditedData((prev) => ({
        ...prev,
        ...studentData,
        academicRecords,
        fullMark: studentData.fullMark || "",
        vivaMarks: studentData.vivaMarks || "",
        writtenMarks: studentData.writtenMarks || "",
        practicalMark: studentData.practicalMark || "",
        letterGrade: studentData.letterGrade || "",
        cgpa: studentData.cgpa || "",
        subjects: studentData.subjects || [],
        publicationDate: studentData.publicationDate || "",
        examinationMonth: studentData.examinationMonth || "",
        // Sync the 'session' field
        session: studentData.session || "",
      }));
    }
  }, [studentData]);

  // Recalculate total marks whenever viva, written, or practical marks change (No Change)
  useEffect(() => {
    const newTotalMarks =
      (Number(editedData.writtenMarks) || 0) +
      (Number(editedData.vivaMarks) || 0) +
      (Number(editedData.practicalMark) || 0);
    setEditedData((prev) => ({
      ...prev,
      totalMarks: newTotalMarks,
    }));
  }, [editedData.writtenMarks, editedData.vivaMarks, editedData.practicalMark]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (e, index) => {
    const { name, value } = e.target;

    if (index === null) {
      // For general fields, including 'session' (No Change)
      setEditedData((prev) => ({ ...prev, [name]: value }));
    } else {
      // For academic records (Semesters) (No Change)
      setEditedData((prev) => {
        const newAcademicRecords = [...prev.academicRecords];
        let newGrade = newAcademicRecords[index].grade;
        let newMark = newAcademicRecords[index].mark;

        // If the 'mark' field (now Semester CGPA) is being updated, automatically calculate the grade
        if (name === "mark") {
          newMark = value;
          // Use the CGPA value to determine the Grade
          newGrade = getGradeFromCGPA(value);
        } else if (name === "grade") {
          // If the user manually selects a grade, honor that choice
          newGrade = value;
        } else {
            // Other fields
            newAcademicRecords[index] = {
                ...newAcademicRecords[index],
                [name]: value,
            };
        }
        
        // Update the specific record
        newAcademicRecords[index] = {
          ...newAcademicRecords[index],
          mark: newMark,
          grade: newGrade, // Update with new calculated grade or manual selection
        };

        return { ...prev, academicRecords: newAcademicRecords };
      });
    }
  };

  // *** UPDATED: Handles both 'names' (textarea value) and 'semester' (select value)
  const handleSubjectChange = (e) => {
    const { name, value } = e.target;
    setNewSubject((prev) => ({ ...prev, [name]: value }));
  };

  // *** UPDATED: Splits the multi-line subject string into an array of objects
  const handleAddSubject = () => {
    // 1. Get the list of subject names, split by newline, and filter out empty lines
    const subjectNames = newSubject.names
      .split('\n')
      .map(name => name.trim())
      .filter(name => name.length > 0);
      
    if (subjectNames.length > 0) {
      // 2. Create an array of subject objects
      const subjectsToAdd = subjectNames.map(name => ({
        name: name,
        semester: newSubject.semester,
      }));

      // 3. Add all new subjects to the main array
      setEditedData((prev) => ({
        ...prev,
        subjects: [...prev.subjects, ...subjectsToAdd],
      }));
      
      // 4. Reset the input fields
      setNewSubject({ names: "", semester: newSubject.semester }); // Keep semester selected
    }
  };

  const handleDeleteSubject = (index) => {
    setEditedData((prev) => {
      const newSubjects = prev.subjects.filter((_, i) => i !== index);
      return { ...prev, subjects: newSubjects };
    });
  };

  const handleSave = () => {
    onSave(editedData);
  };

  // session is NOT excluded so it appears in the main information section (No Change)
  const excludedKeys = [
    "_id",
    "academicRecords",
    "totalMarks",
    "fullMark",
    "vivaMarks",
    "writtenMarks",
    "practicalMark",
    "letterGrade",
    "cgpa",
    "subjects",
    "publicationDate",
    "examinationMonth",
  ];

  const displayKeys = Object.keys(editedData).filter(
    (key) => !excludedKeys.includes(key)
  );
    
  // Grades list from the chart for manual override in the dropdown (No Change)
  const grades = ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "D", "F"];
  
  // *** UPDATED: Use the correct ordinal names
  const semesters = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"]; 

  return (
    <div className="fixed inset-0 bg-gray-950 bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 text-gray-100 rounded-lg shadow-xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto backdrop-blur-sm border border-indigo-500">
        <h2 className="text-2xl font-bold text-indigo-400 mb-6 text-center">
          Edit Student Information
        </h2>

        {/* Main Information Section - includes the editable 'session' field (No Change) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {displayKeys.map((key) => (
            <div key={key}>
              <label
                htmlFor={key}
                className="block text-gray-300 capitalize text-sm mb-1"
              >
                {key.replace(/([A-Z])/g, " $1").trim()}
              </label>
              <input
                type="text"
                name={key}
                id={key}
                value={editedData[key] || ""}
                onChange={(e) => handleChange(e, null)}
                className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          ))}
        </div>

        {/* --- */}
        <h3 className="text-xl font-semibold text-gray-200 mt-8 mb-4 border-b border-gray-700 pb-2">
          Add Subjects
        </h3>
        {/* *** UPDATED: Layout changed to a 2-column or 3-column with textarea */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="md:col-span-1">
            <label
              htmlFor="subjectSemester"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Select Semester
            </label>
            <select
              name="semester"
              id="subjectSemester"
              value={newSubject.semester}
              onChange={handleSubjectChange}
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {semesters.map((s) => (
                <option key={s} value={s} className="bg-gray-900">
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="subjectNames"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Subject Names (One per line)
            </label>
            {/* *** UPDATED: Input field changed to a Textarea */}
            <textarea
              name="names"
              id="subjectNames"
              value={newSubject.names}
              onChange={handleSubjectChange}
              rows="4" // Give it some height
              placeholder="Enter subject names here, each on a new line."
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Add Button moved to its own flex container for better alignment */}
        <div className="flex justify-end mb-8">
            <button
              onClick={handleAddSubject}
              className="px-6 py-2 rounded-md bg-indigo-600 text-gray-100 font-semibold hover:bg-indigo-700 transition"
            >
              Add Subjects for {newSubject.semester} Semester
            </button>
        </div>


        {/* Subject Preview Table (No change) */}
        <h3 className="text-xl font-semibold text-gray-200 mb-4 border-b border-gray-700 pb-2">
          Subject Preview
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="min-w-full rounded-md border border-gray-700">
            <thead className="bg-gray-900">
              <tr>
                <th className="px-4 py-2 text-left text-gray-300 font-medium">
                  Subject
                </th>
                <th className="px-4 py-2 text-left text-gray-300 font-medium">
                  Semester
                </th>
                <th className="px-4 py-2 text-left text-gray-300 font-medium">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {editedData.subjects.map((subject, index) => (
                <tr key={index} className="bg-gray-800 hover:bg-gray-700">
                  <td className="px-4 py-2 text-gray-200">{subject.name}</td>
                  <td className="px-4 py-2 text-gray-200">{subject.semester}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleDeleteSubject(index)}
                      className="text-pink-400 hover:text-pink-500 transition-colors"
                      aria-label={`Delete ${subject.name}`}
                    >
                      <FaTrashAlt />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* --- */}

        <h3 className="text-xl font-semibold text-gray-200 mt-8 mb-4 border-b border-gray-700 pb-2">
          Academic Details (Per Semester)
        </h3>
        <p className="text-sm text-gray-400 mb-4">
          Enter the **CGPA (0.00-4.00)** for each semester, and the Grade will be
          automatically selected based on the grade point.
        </p>

        {/* Academic Information Table/Grid (No Change) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {editedData.academicRecords.map((record, index) => (
            <div key={record.semester} className="p-4 bg-gray-900 rounded-md border border-gray-700">
              <h4 className="text-gray-200 font-medium mb-2 text-indigo-400">
                {record.semester} Semester
              </h4>

              {/* Mark input field, now used for CGPA */}
              <div>
                <label
                  htmlFor={`mark-${index}`}
                  className="block text-gray-400 capitalize text-sm mb-1"
                >
                </label>
                <input
                  type="number"
                  name="mark"
                  id={`mark-${index}`}
                  value={record.mark}
                  onChange={(e) => handleChange(e, index)}
                  step="0.01" 
                  min="0"
                  max="4.00"
                  className="w-full rounded-md bg-gray-800 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              
              {/* Grade dropdown */}
              <div className="mt-4">
                <label
                  htmlFor={`grade-${index}`}
                  className="block text-gray-400 capitalize text-sm mb-1"
                >
                  Grade (Auto-Calculated)
                </label>
                <select
                  name="grade"
                  id={`grade-${index}`}
                  value={record.grade}
                  onChange={(e) => handleChange(e, index)}
                  className="w-full rounded-md bg-gray-800 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  <option value="" className="bg-gray-800">Select Grade</option>
                  {grades.map((g) => (
                    <option key={g} value={g} className="bg-gray-800">
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
        {/* --- */}

        {/* Final Result Section (No Change) */}
        <h3 className="text-xl font-semibold text-gray-200 mt-8 mb-4 border-b border-gray-700 pb-2">
          Final Result (Overall)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="fullMark"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Full Mark
            </label>
            <input
              type="number"
              name="fullMark"
              id="fullMark"
              value={editedData.fullMark}
              onChange={(e) => handleChange(e, null)}
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label
              htmlFor="writtenMarks"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Written Marks
            </label>
            <input
              type="number"
              name="writtenMarks"
              id="writtenMarks"
              value={editedData.writtenMarks}
              onChange={(e) => handleChange(e, null)}
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label
              htmlFor="vivaMarks"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Viva Marks
            </label>
            <input
              type="number"
              name="vivaMarks"
              id="vivaMarks"
              value={editedData.vivaMarks}
              onChange={(e) => handleChange(e, null)}
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label
              htmlFor="practicalMark"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Practical Mark
            </label>
            <input
              type="number"
              name="practicalMark"
              id="practicalMark"
              value={editedData.practicalMark}
              onChange={(e) => handleChange(e, null)}
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label
              htmlFor="totalMarks"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Total Marks
            </label>
            <input
              type="number"
              name="totalMarks"
              id="totalMarks"
              value={editedData.totalMarks}
              readOnly
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 cursor-not-allowed"
            />
          </div>
          <div>
            <label
              htmlFor="letterGrade"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Letter Grade
            </label>
            <select
              name="letterGrade"
              id="letterGrade"
              value={editedData.letterGrade}
              onChange={(e) => handleChange(e, null)}
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="" className="bg-gray-900">Select Grade</option>
              {grades.map((g) => (
                <option key={g} value={g} className="bg-gray-900">
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="cgpa"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              CGPA (Overall)
            </label>
            <input
              type="number"
              name="cgpa"
              id="cgpa"
              value={editedData.cgpa}
              onChange={(e) => handleChange(e, null)}
              step="0.01"
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          {/* Custom fields start here */}
          <div>
            <label
              htmlFor="publicationDate"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Publication Date
            </label>
            <input
              type="text"
              name="publicationDate"
              id="publicationDate"
              value={editedData.publicationDate}
              onChange={(e) => handleChange(e, null)}
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label
              htmlFor="examinationMonth"
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Examination Month
            </label>
            <input
              type="text"
              name="examinationMonth"
              id="examinationMonth"
              value={editedData.examinationMonth}
              onChange={(e) => handleChange(e, null)}
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          
          {/* Read-Only Mirrored 'session' field (No Change) */}
          <div>
            <label
              htmlFor="sessionMirror" 
              className="block text-gray-300 capitalize text-sm mb-1"
            >
              Session (Display)
            </label>
            <input
              type="text"
              name="sessionMirror" 
              id="sessionMirror"
              value={editedData.session} 
              readOnly 
              className="w-full rounded-md bg-gray-900 text-gray-100 border border-gray-700 px-3 py-2 cursor-not-allowed"
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-md bg-gray-700 text-gray-300 hover:bg-gray-600 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 rounded-md bg-indigo-600 text-gray-100 font-semibold hover:bg-indigo-700 transition"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}