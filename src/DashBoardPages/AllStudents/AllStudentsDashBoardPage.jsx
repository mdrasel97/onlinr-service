import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useLoaderData } from "react-router";
import { PDFDownloadLink } from "@react-pdf/renderer";
import useAxiosSecure from "../../CustomHooks/useAxios";
import EditStudentModalDashBoard from "./EditStudentModalDashBoard";
import AdmitCardPDF from "../Branches-All-Page/AllStudent/AdmitCardPDF";
import RegistrationCard from "../Branches-All-Page/AllStudent/RegistrationCard";
import Certificate from "../Branches-All-Page/AllStudent/Certificate";
import Transcript from "../Branches-All-Page/AllStudent/Transcript";
import TranscriptOne from "../Branches-All-Page/AllStudent/TranscriptOne";
import NIDCard from "../Branches-All-Page/AllStudent/NIDCard";
import UpdateGradeModal from "./UpdateGradeModal";

export default function AllStudentsDashBoardPage() {
  const initialStudents = useLoaderData();
  const [students, setStudents] = useState(initialStudents);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [updategrademodal, setUpdateGradeModal] = useState(false);
  const axiosSecure = useAxiosSecure();
  const [userId, setUserId] = useState();
  const [searchQuery, setSearchQuery] = useState("");

  // Sort students by roll number when the component loads
  useEffect(() => {
    const sortedStudents = [...initialStudents].sort(
      (a, b) => b.studentRollNumber - a.studentRollNumber
    );
    setStudents(sortedStudents);
  }, [initialStudents]);

  // update grade
  const handleUpdateGrade = (id) => {
    setUserId(id);
    setUpdateGradeModal(true);
  };

  // handle click
  const handleEditClick = (student) => {
    setCurrentStudent(student);
    setIsModalOpen(true);
  };

  const handleSaveEdit = async (editedStudent) => {
    try {
      const { _id, ...studentDataToSend } = editedStudent;
      const res = await axiosSecure.patch(
        `/StudentsList/${_id}`,
        studentDataToSend
      );

      if (res.data.success) {
        setStudents(
          students.map((student) =>
            student._id === _id ? editedStudent : student
          )
        );
        Swal.fire({
          icon: "success",
          title: "Updated!",
          text: res.data.message,
          // Using Tailwind colors from user's preference
          confirmButtonColor: "#4f46e5", // indigo-600
          background: "#1F2937", // gray-800
          color: "#D1D5DB", // gray-300
        });
        setIsModalOpen(false);
        setCurrentStudent(null);
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Could not update student data.",
        confirmButtonColor: "#4f46e5", // indigo-600
        background: "#1F2937", // gray-800
        color: "#D1D5DB", // gray-300
      });
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setCurrentStudent(null);
  };

  const handleDeleteClick = (mongoId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      background: "#1F2937", // gray-800
      color: "#D1D5DB", // gray-300
      showCancelButton: true,
      confirmButtonColor: "#4f46e5", // indigo-600
      cancelButtonColor: "#EC4899", // pink-500
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosSecure.delete(`/StudentsList/${mongoId}`);
          if (res.data.success) {
            const updatedStudents = students.filter(
              (student) => student._id !== mongoId
            );
            setStudents(updatedStudents);
            Swal.fire({
              title: "Deleted!",
              text: res.data.message,
              icon: "success",
              background: "#1F2937", // gray-800
              color: "#D1D5DB", // gray-300
              confirmButtonColor: "#4f46e5", // indigo-600
            });
          }
        } catch (error) {
          Swal.fire({
            icon: "error",
            title: "Deletion Failed",
            text: "Could not delete student.",
            confirmButtonColor: "#4f46e5", // indigo-600
            background: "#1F2937", // gray-800
            color: "#D1D5DB", // gray-300
          });
        }
      }
    });
  };

  // Function to handle the Certificate toggle
  const handleCertificateToggle = async (mongoId, currentStatus) => {
    const newStatus =
      currentStatus === "CertificateAllowed"
        ? "CertificateNotAllowed"
        : "CertificateAllowed";
    try {
      const res = await axiosSecure.patch(`/StudentsList/${mongoId}`, {
        CertificateAllowed: newStatus,
      });

      if (res.data.success) {
        setStudents((prevStudents) =>
          prevStudents.map((student) =>
            student._id === mongoId
              ? { ...student, CertificateAllowed: newStatus }
              : student
          )
        );
        Swal.fire({
          icon: "success",
          title: "Status Updated!",
          text: `Certificate status changed to ${newStatus}`,
          confirmButtonColor: "#4f46e5", // indigo-600
          background: "#1F2937", // gray-800
          color: "#D1D5DB", // gray-300
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Could not update Certificate status.",
        confirmButtonColor: "#4f46e5", // indigo-600
        background: "#1F2937", // gray-800
        color: "#D1D5DB", // gray-300
      });
    }
  };

  // Function to handle the Transcript toggle
  // ----------------------------------------------------------------------
  // **NEW CODE START: Function to handle the Transcript toggle**
  // ----------------------------------------------------------------------
  const handleTranscriptToggle = async (mongoId, currentStatus) => {
    const newStatus =
      currentStatus === "TranscriptAllowed"
        ? "TranscriptNotAllowed"
        : "TranscriptAllowed";
    try {
      const res = await axiosSecure.patch(`/StudentsList/${mongoId}`, {
        TranscriptAllowed: newStatus,
      });

      if (res.data.success) {
        setStudents((prevStudents) =>
          prevStudents.map((student) =>
            student._id === mongoId
              ? { ...student, TranscriptAllowed: newStatus }
              : student
          )
        );
        Swal.fire({
          icon: "success",
          title: "Status Updated!",
          text: `Transcript status changed to ${newStatus}`,
          confirmButtonColor: "#4f46e5", // indigo-600
          background: "#1F2937", // gray-800
          color: "#D1D5DB", // gray-300
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Could not update Transcript status.",
        confirmButtonColor: "#4f46e5", // indigo-600
        background: "#1F2937", // gray-800
        color: "#D1D5DB", // gray-300
      });
    }
  };
  // ----------------------------------------------------------------------
  // **NEW CODE END**
  // ----------------------------------------------------------------------

  // Function to handle the branchPermisson toggle
  const handleBranchPermissionToggle = async (mongoId, currentStatus) => {
    const newStatus =
      currentStatus === "branchPermisson"
        ? "branchPermissonNotAllowed"
        : "branchPermisson";
    try {
      const res = await axiosSecure.patch(`/StudentsList/${mongoId}`, {
        branchPermisson: newStatus,
      });

      if (res.data.success) {
        setStudents((prevStudents) =>
          prevStudents.map((student) =>
            student._id === mongoId
              ? { ...student, branchPermisson: newStatus }
              : student
          )
        );
        Swal.fire({
          icon: "success",
          title: "Status Updated!",
          text: `Branch Permission status changed to ${newStatus}`,
          confirmButtonColor: "#4f46e5", // indigo-600
          background: "#1F2937", // gray-800
          color: "#D1D5DB", // gray-300
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Could not update branch permission status.",
        confirmButtonColor: "#4f46e5", // indigo-600
        background: "#1F2937", // gray-800
        color: "#D1D5DB", // gray-300
      });
    }
  };

  // Function to delete the finalScore field
  const handleFinalScoreDelete = (mongoId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the Final Score (Grade) for this student! This action uses $unset.",
      icon: "warning",
      background: "#1F2937", // gray-800
      color: "#D1D5DB", // gray-300
      showCancelButton: true,
      confirmButtonColor: "#4f46e5", // indigo-600
      cancelButtonColor: "#EC4899", // pink-500
      confirmButtonText: "Yes, delete Final Score!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          // Use the MongoDB $unset operator to remove the field
          const res = await axiosSecure.patch(`/StudentsList/${mongoId}`, {
            $unset: { finalscore: "" }, // $unset removes the field entirely
          });

          if (res.data.success) {
            // Update state: filter out the finalScore key from the student object
            setStudents((prevStudents) =>
              prevStudents.map((student) => {
                if (student._id === mongoId) {
                  const newStudent = { ...student };
                  delete newStudent.finalscore; // Delete the key from the state object
                  return newStudent;
                }
                return student;
              })
            );
            Swal.fire({
              title: "Score Deleted!",
              text: "The finalScore field has been removed from the student record.",
              icon: "success",
              background: "#1F2937", // gray-800
              color: "#D1D5DB", // gray-300
              confirmButtonColor: "#4f46e5", // indigo-600
            });
          }
        } catch (error) {
          Swal.fire({
            icon: "error",
            title: "Deletion Failed",
            text: "Could not remove the final score.",
            confirmButtonColor: "#4f46e5", // indigo-600
            background: "#1F2937", // gray-800
            color: "#D1D5DB", // gray-300
          });
        }
      }
    });
  };

  const filteredStudents = students.filter((student) =>
    String(student.studentRollNumber)
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const displayKeys =
    students.length > 0
      ? Object.keys(students[0]).filter(
          (key) =>
            key !== "_id" &&
            key !== "branchId" &&
            key !== "academicRecords" &&
            key != "subjects" &&
            key !== "fullMark" &&
            key !== "vivaMarks" &&
            key !== "writtenMarks" &&
            key !== "practicalMark" &&
            key !== "letterGrade" &&
            key !== "cgpa"
          // Note: 'finalScore' is dynamic, so we'll rely on the state update to remove it from display if it's unset
        )
      : [];

  return (
    <div className="bg-gradient-to-br  min-h-screen flex flex-col items-center py-4 sm:p-8">
      <div className="w-full ">
        <div className="relative rounded-2xl p-4 sm:p-8 shadow-lg bg-gray-800 bg-opacity-80 backdrop-blur-sm border border-gray-700">
          <h1 className="text-2xl font-bold text-gray-100 mb-6 text-center">
            Student Information Table
          </h1>

          {/* Search Input Field */}
          <div className="mb-6 flex justify-center">
            <input
              type="text"
              placeholder="Search by Roll Number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-1/2 p-3 rounded-lg bg-gray-900 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700 rounded-lg overflow-hidden">
              <thead className="bg-gray-900">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Picture
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Admit-Card
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Registration-card
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Certificate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Transcript
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    TranscriptOne
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    NIDCard
                  </th>
                  {/* Certificate Status Header */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider text-nowrap">
                    Certificate Status
                  </th>

                  {/* NEW CODE: Transcript Status Header */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider text-nowrap">
                    Transcript Status
                  </th>

                  {/* Branch Permission Header */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider text-nowrap">
                    Branch Permission
                  </th>

                  {/* Delete Score Header */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider text-nowrap">
                    Delete Score
                  </th>

                  {displayKeys.map((key) => (
                    <th
                      key={key}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                    >
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider text-nowrap">
                    ID Card
                  </th>
                </tr>
              </thead>
              <tbody className="bg-gray-800 divide-y divide-gray-700">
                {filteredStudents.map((student) => (
                  <tr key={student._id}>
                    <td className="px-8 py-4 whitespace-nowrap text-sm text-gray-300">
                      <img
                        src={student.picture}
                        alt="Student"
                        className="w-16 h-16 object-cover rounded"
                      />
                    </td>
                    <td className="my-8 whitespace-nowrap text-md font-medium flex justify-center items-center gap-2">
                      <button
                        onClick={() => handleEditClick(student)}
                        className="text-indigo-400 hover:text-indigo-600 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteClick(student._id)}
                        className="text-red-400 hover:text-pink-600 transition"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleUpdateGrade(student._id)}
                        className="text-green-500"
                      >
                        update
                      </button>
                    </td>

                    <td className="px-8 py-4 whitespace-nowrap text-md">
                      <div className=" p-2 rounded-lg">
                        <AdmitCardPDF student={student}></AdmitCardPDF>
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap text-md text-green-400">
                      <div className=" p-2 rounded-lg">
                        <RegistrationCard student={student}></RegistrationCard>
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap text-md text-green-400">
                      <div className=" p-2 rounded-lg">
                        <Certificate student={student}></Certificate>
                      </div>
                    </td>

                    <td className="px-8 py-4 whitespace-nowrap text-md text-green-400">
                      <div className="  rounded-lg">
                        <Transcript student={student}></Transcript>
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap text-md text-green-400">
                      <div className="  rounded-lg">
                        <TranscriptOne student={student}></TranscriptOne>
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap text-md text-green-400">
                      <div className=" rounded-lg">
                        <NIDCard student={student}></NIDCard>
                      </div>
                    </td>

                    {/* Certificate Status Cell with Toggle Button */}
                    <td className="px-8 py-4 whitespace-nowrap text-md text-gray-300">
                      <button
                        onClick={() =>
                          handleCertificateToggle(
                            student._id,
                            student.CertificateAllowed
                          )
                        }
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
                          student.CertificateAllowed === "CertificateAllowed"
                            ? "bg-indigo-600 hover:bg-indigo-700 text-gray-100" // Allowed (indigo)
                            : "bg-pink-500 hover:bg-pink-600 text-gray-100" // Not Allowed (pink)
                        }`}
                      >
                        {student.CertificateAllowed === "CertificateAllowed"
                          ? "Allowed"
                          : "Not Allowed"}
                      </button>
                    </td>

                    {/* NEW CODE: Transcript Status Cell with Toggle Button */}
                    <td className="px-8 py-4 whitespace-nowrap text-md text-gray-300">
                      <button
                        onClick={() =>
                          handleTranscriptToggle(
                            student._id,
                            student.TranscriptAllowed
                          )
                        }
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
                          student.TranscriptAllowed === "TranscriptAllowed"
                            ? "bg-indigo-600 hover:bg-indigo-700 text-gray-100" // Allowed (indigo)
                            : "bg-pink-500 hover:bg-pink-600 text-gray-100" // Not Allowed (pink)
                        }`}
                      >
                        {student.TranscriptAllowed === "TranscriptAllowed"
                          ? "Allowed"
                          : "Not Allowed"}
                      </button>
                    </td>

                    {/* Branch Permission Cell with Toggle Button */}
                    <td className="px-8 py-4 whitespace-nowrap text-md text-gray-300">
                      <button
                        onClick={() =>
                          handleBranchPermissionToggle(
                            student._id,
                            student.branchPermisson
                          )
                        }
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
                          student.branchPermisson === "branchPermisson"
                            ? "bg-indigo-600 hover:bg-indigo-700 text-gray-100" // Allowed (indigo)
                            : "bg-pink-500 hover:bg-pink-600 text-gray-100" // Not Allowed (pink)
                        }`}
                      >
                        {student.branchPermisson === "branchPermisson"
                          ? "Allowed"
                          : "Not Allowed"}
                      </button>
                    </td>

                    {/* Delete Final Score Button */}
                    <td className="px-8 py-4 whitespace-nowrap text-md text-gray-300">
                      {console.log(student)}
                      <button
                        onClick={() => handleFinalScoreDelete(student._id)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 
                                ${
                                  student.finalscore
                                    ? "bg-pink-500 hover:bg-pink-600 text-gray-100"
                                    : "bg-gray-600 text-gray-400 cursor-not-allowed"
                                }`}
                        disabled={!student.finalscore}
                        title={
                          !student.finalscore
                            ? "No final score to delete"
                            : "Delete final score"
                        }
                      >
                        {student.finalscore ? "Unset Score" : "N/A"}
                      </button>
                    </td>

                    {displayKeys.map((key, index) => (
                      <td
                        key={index}
                        className="px-8 py-4 whitespace-nowrap text-md text-gray-300"
                      >
                        {student[key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredStudents.length === 0 && (
              <div className="text-center text-gray-400 py-8">
                No students found with that roll number.
              </div>
            )}
          </div>
        </div>
      </div>

      {isModalOpen && currentStudent && (
        <EditStudentModalDashBoard
          isOpen={isModalOpen}
          onClose={handleModalClose}
          studentData={currentStudent}
          onSave={handleSaveEdit}
        />
      )}

      {/* update grade  */}

      {updategrademodal && (
        <UpdateGradeModal
          userId={userId}
          setUpdateGradeModal={setUpdateGradeModal}
        ></UpdateGradeModal>
      )}
    </div>
  );
}