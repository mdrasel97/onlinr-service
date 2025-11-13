import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import useAxiosSecure from "../../CustomHooks/useAxios";
import leftLogo from "../../../public/logo-removebg-preview.png";
import Certificate from "../../DashBoardPages/Branches-All-Page/AllStudent/Certificate";

// Framer Motion variants for animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const tableRowVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { y: 0, opacity: 1 },
};

// Helper function to handle the actual download
const triggerDownload = (blob, defaultFilename, headers) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;

  // Attempt to parse filename from Content-Disposition header
  let filename = defaultFilename;
  const contentDisposition = headers.get("Content-Disposition");
  if (contentDisposition && contentDisposition.indexOf("attachment") !== -1) {
    const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
    if (filenameMatch && filenameMatch.length === 2) {
      filename = filenameMatch[1];
    }
  }

  link.setAttribute("download", filename);

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(url);
};

export default function StudentResult({
  govtLine = "Government of the People's Republic of Bangladesh",
  institute = "Bangladesh Youth Technical Institute",
  website = "https://bteibd.com",
  regNo = "C-198379",
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredStudent, setFilteredStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const axiosSecure = useAxiosSecure();

  const handleDownloadPDF = async () => {
    if (searchQuery) {
      const backendUrl = `https://work-two-one.vercel.app/api/generate-pdf/${searchQuery}`;

      // --- DOM Elements for the Animation ---
      const container = document.getElementById("download-progress-container");
      const progressBar = document.getElementById("download-progress-bar");
      const percentageText = document.getElementById("download-percentage");
      const modalText = container
        ? container.querySelector("p:first-child")
        : null;
      // ------------------------------------

      // Reset and show the container
      if (container) container.style.display = "flex";
      if (progressBar) progressBar.style.width = "0%";
      if (percentageText) percentageText.textContent = "0%";
      if (modalText) modalText.textContent = "Downloading PDF...";

      try {
        // 1. Initiate the fetch request
        const response = await fetch(backendUrl);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const totalLength = response.headers.get("Content-Length");

        if (!totalLength) {
          console.warn("Cannot track progress: Content-Length header missing.");
          if (modalText) modalText.textContent = "Preparing download...";

          const blobFallback = await response.blob();
          triggerDownload(blobFallback, "document.pdf", response.headers);
          return;
        }

        const total = parseInt(totalLength, 10);
        let loaded = 0;
        const reader = response.body.getReader();
        const chunks = [];

        // 3. Read the stream data chunk by chunk and update progress
        // eslint-disable-next-line no-constant-condition
        while (true) {
          const { done, value } = await reader.read();

          if (done) {
            break;
          }

          chunks.push(value);
          loaded += value.length;

          // --- ANIMATION UPDATE ---
          const percent = Math.round((loaded / total) * 100);
          if (progressBar) {
            // Update width smoothly using CSS transition
            progressBar.style.width = `${percent}%`;
          }
          if (percentageText) {
            percentageText.textContent = `${percent}%`; // Update percentage text
          }
          // ------------------------
        }

        // Final UI confirmation
        if (modalText) modalText.textContent = "Download Complete!";
        if (percentageText) percentageText.textContent = "100%";

        // Reconstruct and trigger download
        const allChunks = new Uint8Array(loaded);
        let position = 0;
        for (const chunk of chunks) {
          allChunks.set(chunk, position);
          position += chunk.length;
        }
        const blob = new Blob([allChunks], { type: "application/pdf" });
        triggerDownload(blob, "document.pdf", response.headers);
      } catch (error) {
        console.error("Download failed:", error);
        if (modalText) modalText.textContent = "Download Failed!";
        if (progressBar) progressBar.style.width = "0%";
        if (percentageText) percentageText.textContent = "Error";
      } finally {
        // Hide the progress element after a delay
        setTimeout(() => {
          if (container) container.style.display = "none";
        }, 2500); // Wait 2.5 seconds to show completion/failure state
      }
    }
  };

  const handleSearch = async (e) => {
    const query = e.target.value.toUpperCase();
    setSearchQuery(query);
    setLoading(true);

    if (query.length > 0) {
      try {
        const { data } = await axiosSecure.get(`/studentResult/${query}`);
        setFilteredStudent(data);
      } catch (error) {
        setFilteredStudent(null);
        if (error.response && error.response.status === 404) {
          console.log("Student not found.");
        } else {
          console.error("Error fetching student:", error);
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Failed to fetch student data. Please try again.",
            background: "#1F2937",
            color: "#D1D5DB",
          });
        }
      } finally {
        setLoading(false);
      }
    } else {
      setFilteredStudent(null);
      setLoading(false);
    }
  };
  console.log(filteredStudent);
  const studentDetails = filteredStudent
    ? [
        { label: "Name of Student", value: filteredStudent.studentName },
        { label: "Father's Name", value: filteredStudent.fatherName },
        { label: "Mother's Name", value: filteredStudent.motherName },
        { label: "Date of Birth", value: filteredStudent.dob },
        { label: "Institute Name", value: filteredStudent.institute },
        { label: "Institute Code", value: filteredStudent.branchId },
        { label: "Roll", value: filteredStudent.studentRollNumber },
        {
          label: "Registration No",
          value: filteredStudent.studentRegistrationNumber,
        },
        { label: "PassPort/NID", value: filteredStudent.passport },

        { label: "Student Type", value: "Regular" },
        { label: "Course Duration", value: filteredStudent.duration },
        { label: "Session", value: filteredStudent.session },
        { label: "Course Name", value: filteredStudent.searchCourse },
        { label: "CGPA Result", value: filteredStudent.cgpa },
      ]
    : [];

  const finalResultDetails = filteredStudent
    ? [
        { label: "Written", value: filteredStudent.writtenMarks ?? "N/A" },
        { label: "Practical", value: filteredStudent.practicalMark ?? "N/A" },
        { label: "Viva", value: filteredStudent.vivaMarks ?? "N/A" },
        { label: "Total", value: filteredStudent.totalMarks ?? "N/A" },
        { label: "Full Mark", value: filteredStudent.fullMark ?? "N/A" },
        { label: "CGPA", value: filteredStudent.cgpa ?? "N/A" },
        { label: "Grade", value: filteredStudent.letterGrade ?? "N/A" },
      ]
    : [];

  // Check if any academic record has a non-empty mark
  const hasAcademicMarks = filteredStudent?.academicRecords?.some(
    (record) => record.mark !== ""
  );

  // Check if any value in finalResultDetails is NOT "N/A"
  const hasFinalMarks = finalResultDetails.some(
    (detail) => detail.value !== "N/A"
  );

  return (
    <motion.div
      className="font-sans bg-white min-h-90"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/*
        #################################################################
        # DOWNLOAD ANIMATION/PROGRESS BAR MODAL (New Element)           #
        # Uses your custom dark theme and frosted glass effect.         #
        #################################################################
        */}
      <div
        id="download-progress-container"
        className="fixed inset-0 z-50 flex items-center justify-center print:hidden"
        style={{ display: "none" }} // Initial hidden state
      >
        <div
          id="download-modal"
          className="p-6 rounded-lg border shadow-xl w-80 text-gray-100"
          style={{
            backgroundColor: "rgba(31, 41, 55, 0.9)", // bg-gray-800 with 90% opacity
            backdropFilter: "blur(4px)", // backdrop-blur-sm equivalent
            borderColor: "#6366F1", // border-indigo-500
          }}
        >
          <p className="text-gray-100 font-semibold mb-3 text-center">
            Downloading PDF...
          </p>

          {/* Progress Bar Container */}
          <div className="w-full bg-gray-700 rounded-full h-2.5 relative">
            {/* Progress Bar Filler */}
            <div
              id="download-progress-bar"
              className="h-2.5 rounded-full bg-indigo-600 transition-all duration-500 ease-out"
              style={{ width: "0%" }}
            ></div>
          </div>

          {/* Percentage Text */}
          <p
            id="download-percentage"
            className="text-indigo-400 text-sm mt-2 text-center"
          >
            0%
          </p>
        </div>
      </div>
      {/*
        #################################################################
        # END DOWNLOAD ANIMATION MODAL                                  #
        #################################################################
        */}

      <motion.div
        className="max-w-6xl mx-auto my-8 p-1 lg:p-6 shadow-xl
 rounded-lg border border-gray-200"
        variants={itemVariants}
      >
        {/* Search Input Section */}
        <motion.div variants={itemVariants} className="mb-6 print:hidden">
          <label
            htmlFor="studentId"
            className="block text-sm sm:text-xl text-black mb-2 font-extrabold"
          >
            Enter Student Roll
          </label>
          <input
            type="text"
            id="studentId"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="e.g., 750279"
            className="w-full px-4 py-2 rounded-md bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
          />
        </motion.div>

        {/* Student Details & Results */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              className="text-center text-gray-600 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <span className="loading loading-dots loading-lg text-gray-600"></span>
            </motion.div>
          ) : filteredStudent ? (
            <motion.div
              key="details"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <div>
                {/* Main Details Table */}
                <header className="bg-white flex items-center justify-between px-2 sm:px-6 py-4 shadow-sm border-b border-gray-200 print:bg-transparent">
                  <div className="flex-shrink-0 flex items-center">
                    <img
                      src={"https://i.ibb.co.com/9mXKw1yM/bytibd-Logo-03.png"}
                      alt="Seal of Bangladesh"
                      className="w-16 h-18 sm:w-38 sm:h-46 object-cover  p-1"
                      loading="lazy"
                    />
                    2
                  </div>
                  <div className="flex-1 text-center text-gray-900 min-w-0">
                    <p className="text-[10px] sm:text-base leading-tight font-medium">
                      {govtLine}
                    </p>
                    <h1 className="text-base sm:text-3xl font-bold leading-tight mt-1">
                      {institute}
                    </h1>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-1 sm:gap-4 text-xs mt-1">
                      <p className="leading-tight text-[10px] sm:text-xs">
                        Website: {website}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-1 sm:gap-4 text-xs mt-1">
                      <p className="leading-tight text-[10px] sm:text-xs">
                        Govt. Reg No: {regNo}
                      </p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 flex items-center">
                    {/* Image Section */}
                    <div className="flex justify-center items-start pt-2 md:pt-0 ">
                      <img
                        src={`${filteredStudent.picture}`}
                        alt="Student"
                        className="w-19 h-22 sm:w-41 sm:h-48 object-cover border border-gray-300 p-1 bg-white"
                      />
                    </div>
                  </div>
                </header>

                <div className="col-span-1">
                  <table className="min-w-full divide-y divide-gray-300 border border-gray-800 ">
                    <tbody className="divide-y divide-gray-200 ">
                      {studentDetails.map((detail, index) => (
                        <motion.tr
                          key={index}
                          variants={tableRowVariants}
                          className={
                            index % 2 === 0 ? "bg-gray-200" : "bg-white"
                          }
                        >
                          <td className="w-1/3 text-xs sm:text-2xl font-medium text-gray-700 border text-left px-2 py-1 lg:py-0">
                            {detail.label}
                          </td>
                          <td className="w-2/3 text-xs sm:text-2xl text-gray-900 break-words border text-left px-2">
                            {detail.value}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              {/* Academic Records Section */}
              {/* Academic Records Section */}
              {hasAcademicMarks && (
                <div className="overflow-hidden border border-gray-300 shadow-lg my-5">
                  <table className="min-w-full divide-y divide-gray-300 bg-gray-100 table-auto">
                    <thead className="bg-gray-200">
                      <tr>
                        <th
                          colSpan="7"
                          className="p-2 text-black text-center text-xs sm:text-2xl font-semibold uppercase tracking-wider border-b border"
                        >
                          Semester Wise Results
                        </th>
                      </tr>
                      <tr>
                        <th className="px-3 text-gray-700 border text-center text-xs sm:text-2xl">
                          Semester
                        </th>
                        <th className="px-3 text-center text-gray-700 border text-xs sm:text-2xl">
                          Grade
                        </th>
                        <th className="px-3 text-center text-gray-700 border text-xs sm:text-2xl">
                          CGPA
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredStudent.academicRecords
                        .filter((record) => record.mark !== "")
                        .map((record, recordIndex) => (
                          <tr key={recordIndex}>
                            <td className="px-3 text-gray-900 border text-center text-xs sm:text-2xl">
                              {record.semester} Semester
                            </td>
                            <td className="px-3 text-gray-900 border text-center text-xs sm:text-2xl">
                              {record.grade}
                            </td>
                            <td className="px-3 text-gray-900 border text-center text-xs sm:text-2xl">
                              {record.mark}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
              {/* Course Wise Grade/Marks Table */}
              {hasFinalMarks && (
                <div className="mt-8">
                  <table className="min-w-full border border-gray-300">
                    <thead className="bg-gray-200">
                      <tr>
                        <th
                          colSpan="7"
                          className="p-2 text-center text-xs sm:text-2xl font-semibold uppercase tracking-wider text-gray-700 border-b border"
                        >
                          Course Wise Grade/Marks
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        {finalResultDetails.map((detail, index) => (
                          <td
                            key={index}
                            className="text-center font-semibold text-gray-700 uppercase border-r border text-[10px] sm:text-xl"
                          >
                            {detail.label}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        {finalResultDetails.map((detail, index) => (
                          <td
                            key={index}
                            className="w-1/7 text-center text-gray-900 border-r border text-xs sm:text-2xl"
                          >
                            {detail.value}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
              <motion.div
                variants={itemVariants}
                className=" print:hidden flex items-center justify-center m-5"
              >
                {filteredStudent && (
                  <button
                    onClick={handleDownloadPDF}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Download PDF
                  </button>
                )}
              </motion.div>
              <motion.div
                variants={itemVariants}
                className=" print:hidden flex items-center justify-center m-5"
              >
                {filteredStudent.certificateAllowed ===
                  "certificateAllowed" && (
                  <p className="px-8 py-4 whitespace-nowrap text-lg font-bold text-black">
                    Download Your Important Documents:
                  </p>
                )}
              </motion.div>
              <motion.div
                variants={itemVariants}
                className=" print:hidden flex items-center justify-center m-5"
              >
                {filteredStudent.certificateAllowed ===
                  "certificateAllowed" && (
                  <div className="px-8 py-4 whitespace-nowrap text-lg  border rounded-2xl font-bold bg-red-500">
                    <Certificate student={filteredStudent}></Certificate>
                  </div>
                )}
              </motion.div>
            </motion.div>
          ) : searchQuery ? (
            <motion.p
              key="not-found"
              className="text-center text-red-500 mt-8 text-xl sm:text-3xl font-bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              No student found with that ID.
            </motion.p>
          ) : (
            <motion.p
              key="instructions"
              className="text-center text-gray-500 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p>
                If you encounter any problems, reach out to the admin.
                <a href="/ContactForm" className="text-blue-600 font-bold">
                  Click Here
                </a>
              </p>
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
