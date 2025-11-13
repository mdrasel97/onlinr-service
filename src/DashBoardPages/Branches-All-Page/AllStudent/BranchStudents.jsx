import React, { useEffect, useState, useRef, useMemo } from "react";
import Swal from "sweetalert2";
import { useLoaderData } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../CustomHooks/useAxios";
import useAuth from "../../../CustomHooks/useAuth";
import EditStudentModal from "./EditStudentModal";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import AdmitCardPDF from "./AdmitCardPDF";
import RegistrationCard from "./RegistrationCard";
import Certificate from "./Certificate";
import transcript from "./Transcript";
import NIDCard from "./NIDCard";
import Transcript from "./Transcript";

export default function BranchStudents() {
  const initialStudents = useLoaderData();
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const currentUserEmail = user?.email;

  const admitRefs = useRef({});
  const regRefs = useRef({});
  const certRefs = useRef({});

  const { data: instituteData, isLoading: isInstituteDataLoading } = useQuery({
    queryKey: ["currentUserInfo", currentUserEmail],
    queryFn: async () => {
      const result = await axiosSecure.get(
        `/currentUserInfo?email=${currentUserEmail}`
      );
      return result.data;
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  const branchId = instituteData?.currentUserData?.branchId;

  const studentOfCurrentBranch = useMemo(() => {
    if (!initialStudents || !branchId) {
      return [];
    }
    return initialStudents?.filter((student) => student.branchId === branchId);
  }, [initialStudents, branchId]);

  useEffect(() => {
    setStudents(studentOfCurrentBranch);
  }, [studentOfCurrentBranch]);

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
          confirmButtonColor: "#0891b2", // text-indigo-600 equivalent
          background: "#ffffff", // bg-white equivalent
          color: "#1f2937", // text-gray-900 equivalent
        });
        setIsModalOpen(false);
        setCurrentStudent(null);
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Could not update student data.",
        confirmButtonColor: "#0891b2", // text-indigo-600 equivalent
        background: "#ffffff", // bg-white equivalent
        color: "#1f2937", // text-gray-900 equivalent
      });
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setCurrentStudent(null);
  };

  if (isInstituteDataLoading || !initialStudents) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 text-gray-700">
        <span className="loading loading-dots loading-lg text-indigo-600"></span>
      </div>
    );
  }

  const displayKeys =
    students.length > 0
      ? Object.keys(students[0]).filter(
          (key) =>
            key !== "_id" &&
            key !== "branchId" &&
            key !== "academicRecords" &&
            key !== "subjects" &&
            key !== "fullMark" &&
            key !== "vivaMarks" &&
            key !== "writtenMarks" &&
            key !== "practicalMark" &&
            key !== "letterGrade" &&
            key !== "cgpa" &&
            key !== "totalMarks" &&
            key !== "publicationDate" &&
            key !== "examinationMonth" &&
            key !== "institute" &&
            key !== "createdAt" &&
            key !== "picture"
        )
      : [];
  console.log(students);

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center p-5">
      <div className="w-full max-w-7xl">
        <div className="relative rounded-2xl p-8 shadow-xl bg-white border border-gray-200">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Student Information Table
          </h1>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-300 rounded-lg overflow-hidden">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-8 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                    Picture
                  </th>
                  <th className="px-8 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                  <th className="px-8 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider text-nowrap">
                    Admit card
                  </th>
                  <th className="px-8 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider text-nowrap">
                    Registration Card
                  </th>
                  <th className="px-8 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider text-nowrap">
                    NIDCard
                  </th>
                  <th className="px-8 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider text-nowrap">
                    Certificate
                  </th>
                  <th className="px-8 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider text-nowrap">
                    Transcript
                  </th>

                  {displayKeys.map((key) => (
                    <th
                      key={key}
                      className="px-8 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider"
                    >
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {students.map((student) => (
                  <tr key={student._id}>
                    <td className="px-8 py-4 whitespace-nowrap text-sm text-gray-700">
                      <img
                        src={student.picture}
                        alt="Student"
                        className="w-16 h-16 object-cover rounded"
                      />
                    </td>

                    <td className="my-8 whitespace-nowrap text-md font-medium flex justify-center items-center gap-2">
                      {student.letterGrade || (
                        <button
                          onClick={() => handleEditClick(student)}
                          className="text-indigo-600 hover:text-indigo-800 transition"
                        >
                          Edit
                        </button>
                      )}
                    </td>

                    <td className="px-8 py-4 whitespace-nowrap text-md text-amber-500 ">
                      <div className="border border-gray-300 p-2 rounded-lg">
                        <AdmitCardPDF student={student}></AdmitCardPDF>
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap text-md text-green-600">
                      <div className="border border-gray-300 p-2 rounded-lg">
                        <RegistrationCard student={student}></RegistrationCard>
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap text-md text-green-600">
                      <div className="border border-gray-300 p-2 rounded-lg">
                        <NIDCard student={student}></NIDCard>
                      </div>
                    </td>
                    {student.branchPermisson === "branchPermisson" ? (
                      <td className="px-8 py-4 whitespace-nowrap text-md text-green-600">
                        <div className="border border-gray-300 p-2 rounded-lg">
                          <Certificate student={student}></Certificate>
                        </div>
                      </td>
                    ) : (
                      <td className="px-8 py-4 whitespace-nowrap text-md text-red-600">
                        <p>Not Allowed</p>
                      </td>
                    )}
                    {student.TranscriptAllowed === "TranscriptAllowed" ? (
                      <td className="px-8 py-4 whitespace-nowrap text-md text-green-600">
                        <div className="border border-gray-300 p-2 rounded-lg">
                          <Transcript student={student}></Transcript>
                        </div>
                      </td>
                    ) : (
                      <td className="px-8 py-4 whitespace-nowrap text-md text-red-600">
                        <p>Not Allowed</p>
                      </td>
                    )}

                    {displayKeys.map((key, index) => (
                      <td
                        key={index}
                        className="px-8 py-4 whitespace-nowrap text-md text-gray-700"
                      >
                        {student[key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {isModalOpen && currentStudent && (
        <EditStudentModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          studentData={currentStudent}
          onSave={handleSaveEdit}
        />
      )}
    </div>
  );
}
