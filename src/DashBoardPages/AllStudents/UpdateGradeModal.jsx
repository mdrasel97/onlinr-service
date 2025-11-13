import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../CustomHooks/useAxios";

// helper: convert CGPA → Grade (No change)
const getGradeFromCgpa = (cgpa) => {
  if (cgpa >= 4.0) return "A+";
  if (cgpa >= 3.75) return "A";
  if (cgpa >= 3.5) return "A-";
  if (cgpa >= 3.25) return "B+";
  if (cgpa >= 3.0) return "B";
  if (cgpa >= 2.75) return "B-";
  if (cgpa >= 2.5) return "C+";
  if (cgpa >= 2.25) return "C";
  if (cgpa >= 2.0) return "D";
  return "F";
};

// HELPER FUNCTION (No change)
const generateRandomSubjectCode = () => {
  const min = 50000;
  const max = 80000;
  return String(Math.floor(Math.random() * (max - min + 1)) + min);
};

const UpdateGradeModal = ({ userId, setUpdateGradeModal }) => {
  const [subjects, setSubjects] = useState([]);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    getData();
  }, [userId]);

  const getData = async () => {
    try {
      const res = await axiosSecure(`/StudentsList/${userId}`);
      
      // *** MODIFIED LOGIC HERE ***
      const formattedSubjects = (res?.data?.subjects || []).map((s) => {
        // Determine the subject code: use existing one, or generate random if missing
        const code = s.subjectCode 
          ? s.subjectCode // Use existing code if present
          : generateRandomSubjectCode(); // Generate new code if missing
          
        return {
          ...s,
          cgpa: s.cgpa !== undefined ? s.cgpa.toString() : "",
          subjectCode: code, // Use the determined code
          credit: s.credit || "",
        };
      });
      // *** END MODIFIED LOGIC ***
      
      setSubjects(formattedSubjects);
    } catch (err) {
      console.error("Error fetching student data:", err);
    }
  };

  // ... (rest of the component functions: handleCgpaChange, handleInputChange, etc. - no changes needed)
// ... (rest of the component functions: handleCgpaChange, handleInputChange, etc. - no changes needed)

  const handleCgpaChange = (index, value) => {
    // Allows empty string, which is handled below for grade calculation
    if (value !== "" && !/^\d*\.?\d*$/.test(value)) return; 
    if (parseFloat(value) > 4) return;
    if (value.includes(".") && value.split(".")[1].length > 2) return;

    const updated = [...subjects];
    updated[index].cgpa = value;

    const numericValue = parseFloat(value);
    if (!isNaN(numericValue) && value !== "") { // Check for empty string explicitly
      updated[index].grade = getGradeFromCgpa(numericValue);
    } else {
      updated[index].grade = "-";
    }

    setSubjects(updated);
  };

  const handleInputChange = (index, field, value) => {
    const updated = [...subjects];
    updated[index][field] = value;
    setSubjects(updated);
  };

  // addSubject function (No change, it's correct for adding new rows)
  const addSubject = () => {
    setSubjects([
      ...subjects,
      {
        name: "",
        semester: "",
        cgpa: "",
        grade: "-",
        subjectCode: generateRandomSubjectCode(), 
        credit: "",
      },
    ]);
  };

  const removeSubject = (index) => {
    const updated = subjects.filter((_, i) => i !== index);
    setSubjects(updated);
  };

  const handleUpdate = async () => {
    try {
      const res = await axiosSecure.patch(`/StudentsList/${userId}`, {
        subjects: subjects.map(
          ({ name, semester, cgpa, grade, subjectCode, credit }) => ({
            name,
            semester,
            cgpa: parseFloat(cgpa) || 0, 
            grade,
            subjectCode,
            credit: credit, 
          })
        ),
      });

      if (res.data.success) {
        alert("Grades updated successfully!");
        setUpdateGradeModal(false);
      }
    } catch (err) {
      console.error("Error updating grades:", err);
      alert("Failed to update grades");
    }
  };


  return (
    <div className="fixed inset-0 bg-gray-950 bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 text-gray-100 rounded-lg shadow-xl p-8 max-w-6xl w-full backdrop-blur-sm">
        <h2 className="text-2xl font-bold text-indigo-400 mb-6 text-center">
          Update Result
        </h2>

        {/* scrollable table container */}
        <div className="overflow-x-auto mb-8 max-h-96 overflow-y-auto border border-gray-700 rounded-md">
          <table className="min-w-full rounded-md">
            <thead className="bg-gray-900">
              <tr>
                <th className="px-4 py-2 text-gray-300 font-medium">Subject</th>
                <th className="px-4 py-2 text-gray-300 font-medium">Semester</th>
                <th className="px-4 py-2 text-gray-300 font-medium">Subject Code</th>
                <th className="px-4 py-2 text-gray-300 font-medium">Credit</th>
                <th className="px-4 py-2 text-gray-300 font-medium">Grade</th>
                <th className="px-4 py-2 text-gray-300 font-medium">CGPA</th>
                <th className="px-4 py-2 text-gray-300 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {subjects.map((subject, index) => (
                <tr key={index} className="bg-gray-800 hover:bg-gray-700">
                  <td className="px-4 py-2">
                    <input
                      className="bg-white text-black rounded-sm px-2 py-1"
                      type="text"
                      value={subject.name}
                      onChange={(e) =>
                        handleInputChange(index, "name", e.target.value)
                      }
                      placeholder="Subject"
                    />
                  </td>
                  <td className="px-4 py-2">
                    <input
                      className="bg-white text-black rounded-sm px-2 py-1"
                      type="text"
                      value={subject.semester}
                      onChange={(e) =>
                        handleInputChange(index, "semester", e.target.value)
                      }
                      placeholder="Semester"
                    />
                  </td>
                  <td className="px-4 py-2">
                    {/* The subjectCode input is bound to the state, allowing users to edit the pre-filled random number */}
                    <input
                      className="bg-white text-black rounded-sm px-2 py-1"
                      type="text"
                      value={subject.subjectCode}
                      onChange={(e) =>
                        handleInputChange(index, "subjectCode", e.target.value)
                      }
                      placeholder="Subject Code"
                    />
                  </td>
                  <td className="px-4 py-2">
                    <input
                      className="bg-white text-black rounded-sm px-2 py-1 w-20"
                      type="text"
                      value={subject.credit}
                      onChange={(e) =>
                        handleInputChange(index, "credit", e.target.value)
                      }
                      placeholder="Credit"
                    />
                  </td>
                  <td className="px-4 py-2 text-gray-200">
                    {subject.grade || "-"}
                  </td>
                  <td className="px-4 py-2">
                    <input
                      className="bg-white text-black rounded-sm px-2 py-1 w-20"
                      type="number"
                      step="0.01"
                      min="0"
                      max="4"
                      value={subject.cgpa}
                      onChange={(e) => handleCgpaChange(index, e.target.value)}
                    />
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => removeSubject(index)}
                      className="text-red-400 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add subject button */}
        <button
          onClick={addSubject}
          className="mb-6 px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700"
        >
          + Add Subject
        </button>

        {/* Action buttons */}
        <div className="flex justify-end gap-4 mt-4">
          <button
            onClick={() => setUpdateGradeModal(false)}
            className="px-6 py-2 rounded-md bg-gray-700 text-gray-300 hover:bg-gray-600 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="px-6 py-2 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateGradeModal;