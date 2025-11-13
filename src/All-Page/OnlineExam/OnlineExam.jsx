import React, { useState, useMemo } from "react";
import useAxiosSecure from "../../CustomHooks/useAxios";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiPhone, FiAward, FiSearch } from "react-icons/fi";
import {
  FaIdBadge,
  FaUniversity,
  FaBookOpen,
  FaCheckCircle,
  FaTimesCircle,
  FaHourglassHalf,
  FaTrophy,
} from "react-icons/fa";
import {
  FaUser,
  FaMobileAlt, // or FaPhone
  FaCalendarAlt, // NEW
  FaHashtag, // NEW
  FaIdCard, // NEW
} from "react-icons/fa";
import ExamPage from "./ExamPage";

// --- Theme Variables ---
const darkBgGradient = "bg-white max-w-7xl mx-auto";

// Updated Light Theme for Scoreboard (Cyan/Amber Scheme)
const lightCardClasses =
  "bg-white p-4 sm:p-8 md:p-10 rounded-2xl border border-indigo-400 shadow-2xl shadow-indigo-200/50";
const lightTextPrimary = "text-gray-900";
const lightTextSecondary = "text-gray-600";
const lightTextAccent = "text-indigo-600"; // Primary Accent: Cyan
// -----------------------------------------------------------------

// --- Scoreboard Component ---
const Scoreboard = ({ pastExamTakers, isLoading, isError }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const sortedTakers = useMemo(() => {
    if (!pastExamTakers) return [];
    // 1. Sort by finalscore descending
    const sorted = [...pastExamTakers].sort(
      (a, b) => (b.finalscore || 0) - (a.finalscore || 0)
    );

    // 2. Filter by search term
    if (!searchTerm) return sorted;

    const lowerCaseSearch = searchTerm.toLowerCase();

    return sorted.filter(
      (student) =>
        student.studentName &&
        student.studentName.toLowerCase().includes(lowerCaseSearch)
    );
  }, [pastExamTakers, searchTerm]);

  if (isLoading) {
    return (
      <div className={lightCardClasses}>
        <p className={`${lightTextAccent} text-center`}>
          Loading Exam Results...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={lightCardClasses}>
        <p className="text-red-600 text-center">Error fetching results.</p>
      </div>
    );
  }

  const isResultsFound = sortedTakers.length > 0;

  return (
    <motion.div
      className={`${lightCardClasses} w-full`}
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
    >
      <h3
        // Secondary Accent Icon (Amber)
        className={`text-xl font-bold mb-4 ${lightTextAccent} flex items-center gap-2 border-b border-gray-300 pb-2`}
      >
        <FaTrophy className="text-amber-500" /> Exam Scoreboard
      </h3>

      {/* --- Search Input Field (Cyan Focus) --- */}
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Search by student name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          // Focus Ring/Border Cyan
          className="w-full pl-10 pr-4 py-2 bg-white text-gray-800 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
        />
        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
      </div>

      {/* Conditional Rendering for No Results/No Takers */}
      {!isResultsFound && (
        <p className={lightTextSecondary + " text-center py-8"}>
          {pastExamTakers?.length === 0
            ? "No exam results recorded yet."
            : "No students found matching your search."}
        </p>
      )}

      {/* Scrollable container: Only shows if results are found */}
      {isResultsFound && (
        <div className="overflow-y-auto max-h-[70vh] pr-2">
          <div className="space-y-3">
            {sortedTakers.map((student, index) => (
              <motion.div
                key={student._id}
                className={`p-3 rounded-lg flex justify-between items-center transition duration-200 border ${
                  index === 0 && !searchTerm
                    ? "bg-yellow-100 border-yellow-400 shadow-md shadow-yellow-200/50"
                    : index < 3 && !searchTerm
                    ? "bg-gray-200 border-gray-300"
                    : "bg-white border-gray-200 hover:bg-white"
                } ${
                  searchTerm &&
                  student.studentName
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
                    ? // Cyan Highlight Ring/BG
                      "ring-2 ring-indigo-500 bg-indigo-50/50"
                    : ""
                }`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.05 * (index > 6 ? 0 : index) }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`text-lg font-extrabold w-6 text-center ${
                      index === 0
                        ? "text-yellow-600"
                        : index < 3
                        ? "text-gray-700"
                        : "text-gray-500"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div>
                    <p className={`font-semibold ${lightTextPrimary}`}>
                      {student.studentName}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    // Primary Accent Text (Cyan)
                    className={`text-xl font-bold ${lightTextAccent} flex items-center gap-1`}
                  >
                    {student.finalscore}
                    {/* Secondary Accent Icon (Amber) */}
                    <FiAward className="text-amber-500" />
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};
// --- END Scoreboard Component ---

export default function OnlineExam() {
  const [showModal, setShowModal] = useState(true);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loggedInStudent, setLoggedInStudent] = useState(null);
  const [isExamStarted, setIsExamStarted] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const axiosSecure = useAxiosSecure();

  // --- Theme/Style Configuration (for logged-in view) ---
  const backgroundClasses = "bg-white";
  // Updated Card Border/Shadow (Cyan Scheme)
  const cardClasses =
    "bg-white p-4 sm:p-8 md:p-10 rounded-2xl border-2 border-indigo-400 shadow-2xl shadow-indigo-200/50";

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  // 1. FETCH ALL STUDENTS (for login)
  const { data: allStudents = [] } = useQuery({
    queryKey: ["allStudents"],
    queryFn: async () => {
      const result = await axiosSecure.get(`/allStudents`);
      return result.data;
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  // 2. FETCH ALL QUESTIONS (to derive subjects)
  const {
    data: allQuestions = [],
    isLoading: isLoadingQuestions,
    isError: isQuestionsError,
  } = useQuery({
    queryKey: ["allQuestionsBulk"],
    queryFn: async () => {
      const response = await axiosSecure.get("/bulk");
      return response.data;
    },
    staleTime: 60000,
    refetchOnMount: false,
  });

  // 3. FETCH STUDENTS WHO HAVE COMPLETED THE EXAM (for Scoreboard)
  const {
    data: pastExamTakers,
    isLoading: isLoadingScores,
    isError: isScoresError,
  } = useQuery({
    queryKey: ["pastExamTakers"],
    queryFn: async () => {
      const result = await axiosSecure.get(`/allStudents?status=completed`);
      return result.data.filter(
        (s) => s.finalscore !== undefined && s.finalscore !== null
      );
    },
    staleTime: 5000,
    refetchInterval: 10000,
  });

  // 4. DERIVE UNIQUE SUBJECTS FROM FETCHED DATA
  const uniqueSubjects = [
    ...new Set(allQuestions.map((q) => q.subjectName).filter(Boolean)),
  ];

  // --- Login Logic ---
  const handleLogin = () => {
    const correctStudent = allStudents.find(
      (student) =>
        student.studentName === name && student.guardianPhone === phone
    );

    if (correctStudent) {
      setLoggedInStudent(correctStudent);
      setShowModal(false);
    } else {
      alert("Enter Correct Name and Phone Number");
    }
  };

  // --- Exam Start/End Logic ---
  const startExam = () => {
    if (selectedSubject) {
      setIsExamStarted(true);
    } else {
      alert("Please select a subject before starting the exam.");
    }
  };

  const endExam = () => {
    setIsExamStarted(false);
    setSelectedSubject(null);
  };

  // --- Subject Filtering and Auto-Selection Logic ---
  // These variables need to be defined outside the return statement,
  // but they are dependent on loggedInStudent, so we handle the null case.
  const studentCourse = loggedInStudent?.searchCourse;

  // Filter the unique subjects array to only include the student's course (if it exists)
  const filteredSubjects =
    studentCourse && uniqueSubjects.includes(studentCourse)
      ? [studentCourse]
      : [];

  const hasAvailableSubject = filteredSubjects.length > 0;

  React.useEffect(() => {
    // Only run if the student is logged in and the subjects are available
    if (
      loggedInStudent &&
      hasAvailableSubject &&
      filteredSubjects.length === 1 &&
      selectedSubject === null
    ) {
      setSelectedSubject(filteredSubjects[0]);
    }
    // Added loggedInStudent to the dependency array to ensure the logic runs after login.
  }, [loggedInStudent, hasAvailableSubject, filteredSubjects, selectedSubject]);

  // --- END Subject Filtering and Auto-Selection Logic ---

  // --- PREPARATORY GUIDE COMPONENT ---
  const PrepGuide = () => (
    <motion.div
      variants={containerVariants}
      className="w-full mx-auto mt-8 p-0"
    >
      <div
        className={`p-6 rounded-xl border border-gray-300 bg-white text-gray-800`}
      >
        <h2
          // Primary Accent Text (Cyan)
          className="text-xl sm:text-2xl font-bold text-indigo-700 mb-6 border-b border-indigo-200 pb-2"
        >
          অনলাইন পরীক্ষার পূর্ব প্রস্তুতি
        </h2>

        {/* --- Section 1: পূর্ব প্রস্তুতি --- */}
        <motion.div variants={itemVariants} className="mb-6">
          <h3
            // Secondary Accent Text (Amber) and Primary Accent Icon (Cyan)
            className="text-lg font-semibold text-amber-500 mb-2 flex items-center gap-2"
          >
            <FaCheckCircle className="text-indigo-500 text-base" /> পরীক্ষার আগে
            করণীয়
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-green-500 font-bold mt-1">✓</span>
              <p>
                <strong>ইন্টারনেট সংযোগ নিশ্চিত করুন:</strong> ভালো স্পিডের
                ইন্টারনেট ব্যবহার করুন।
              </p>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 font-bold mt-1">✓</span>
              <p>
                <strong>ডিভাইস প্রস্তুত রাখুন:</strong> ডিভাইস সম্পূর্ণ চার্জে
                রাখুন এবং চার্জার পাশে রাখুন।
              </p>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 font-bold mt-1">✓</span>
              <p>
                <strong>শান্ত পরিবেশে বসুন:</strong> একটি নিরিবিলি স্থানে বসুন।
              </p>
            </li>
          </ul>
        </motion.div>

        {/* --- Section 2: পরীক্ষার সময় করণীয় --- */}
        <motion.div
          variants={itemVariants}
          className="mb-6 border-t pt-4 border-gray-200"
        >
          <h3
            // Secondary Accent Text (Amber) and Primary Accent Icon (Cyan)
            className="text-lg font-semibold text-amber-500 mb-2 flex items-center gap-2"
          >
            <FaHourglassHalf className="text-indigo-500 text-base" /> পরীক্ষার
            সময় করণীয়
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-1">→</span>
              <p>
                <strong>সময় মেনে শুরু করুন:</strong> নির্ধারিত সময়ের অন্তত ১০
                মিনিট আগে লগইন করুন।
              </p>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-500 font-bold mt-1">⊘</span>
              <p>
                <strong>চিটিং বা সাহায্য নেওয়া থেকে বিরত থাকুন:</strong>{" "}
                সিস্টেম মনিটরিং এড়িয়ে চলুন।
              </p>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-1">→</span>
              <p>
                <strong>প্রতি প্রশ্ন সাবধানে জমা দিন:</strong> "Submit" বা
                "Next" বোতাম ভালোভাবে ক্লিক হয়েছে কিনা নিশ্চিত করুন।
              </p>
            </li>
          </ul>
        </motion.div>

        {/* --- Section 3: পরীক্ষা শেষে --- */}
        <motion.div
          variants={itemVariants}
          className="border-t pt-4 border-gray-200"
        >
          <h3
            // Secondary Accent Text (Amber) and Primary Accent Icon (Cyan)
            className="text-lg font-semibold text-amber-500 mb-2 flex items-center gap-2"
          >
            <FaTimesCircle className="text-indigo-500 text-base" /> পরীক্ষা শেষে
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold mt-1">✓</span>
              <p>
                <strong>Submit করার পর নিশ্চিত হন:</strong> “Submitted
                Successfully” বার্তাটি দেখুন।
              </p>
            </li>
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
  // --- END PREPARATORY GUIDE COMPONENT ---

  // RENDER THE EXAM PAGE
  if (isExamStarted && loggedInStudent) {
    return (
      <ExamPage
        loggedInStudent={loggedInStudent}
        subjectName={selectedSubject}
        allQuestions={allQuestions}
        onExamEnd={endExam}
      />
    );
  }

  // Handle Loading/Error while fetching subjects (Logged-in view)
  if (loggedInStudent && (isLoadingQuestions || isQuestionsError)) {
    return (
      <div
        className={`flex items-center justify-center min-h-screen ${backgroundClasses}`}
      >
        <p
          className={`text-xl ${
            isQuestionsError ? "text-red-600" : "text-indigo-700"
          }`}
        >
          {isQuestionsError
            ? "Error fetching exam subjects. Please check your network."
            : "Loading exam subjects... Please wait."}
        </p>
      </div>
    );
  }

  // RENDER THE STUDENT PROFILE PAGE (with subject selection and guide)
  if (loggedInStudent) {
    const isStartDisabled = !selectedSubject || loggedInStudent.finalscore;
    // Start button now uses Amber (Secondary Accent)
    const startButtonClasses = isStartDisabled
      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
      : "bg-amber-500 text-white hover:bg-amber-600 shadow-lg shadow-amber-300/50";

    const getSubjectButtonClasses = (subject) =>
      // Selected Subject now uses Cyan (Primary Accent) and Amber border (Secondary Accent)
      selectedSubject === subject
        ? "bg-indigo-600 hover:bg-indigo-700 text-white border-2 border-amber-400 shadow-lg shadow-indigo-300/50"
        : "bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400";

    console.log(loggedInStudent);
    return (
      <div
        className={`flex flex-col items-center justify-start min-h-screen ${backgroundClasses}`}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-6xl w-full relative p-3 sm:p-5"
        >
          <div className={cardClasses}>
            {/* --- Student Profile Details --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 items-center">
              <div className="text-center lg:col-span-1">
                <motion.div variants={itemVariants}>
                  <img
                    src={loggedInStudent.picture}
                    alt={loggedInStudent.studentName}
                    // Primary Accent Border/Shadow (Cyan)
                    className="w-34 h-42 sm:w-40 sm:h-48 md:w-48 md:h-58 rounded-2xl mx-auto mb-4 object-cover
                             border-4 border-indigo-500 shadow-lg shadow-indigo-300/50"
                  />
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 flex items-center justify-center gap-2">
                    {/* Primary Accent Icon (Cyan) */}
                    <FiUser className="text-indigo-600" />{" "}
                    {loggedInStudent.studentName}
                  </p>
                  <p className="text-sm sm:text-base text-gray-600 flex items-center justify-center gap-2">
                    {/* Secondary Accent Icon (Amber) */}
                    <FaIdBadge className="text-amber-500" />{" "}
                    {loggedInStudent.passport}
                  </p>
                </motion.div>
              </div>

              <div className="lg:col-span-2">
                <motion.div variants={itemVariants}>
                  <h2
                    // Secondary Accent Text (Amber)
                    className="text-lg sm:text-xl font-bold mb-4 text-amber-500 flex items-center gap-2 lg:text-2xl border-b border-gray-200 pb-2"
                  >
                    <FaUniversity className="text-amber-500" />
                    {loggedInStudent?.institute}
                  </h2>
                </motion.div>
                <div className="space-y-4 sm:space-y-6">
                  <motion.div variants={itemVariants}>
                    <h3
                      // Primary Accent Text (Cyan)
                      className="text-xl sm:text-2xl font-bold text-indigo-700 flex items-center gap-2"
                    >
                      <FiUser className="text-indigo-600" /> Student Information
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-3 text-gray-700 text-sm sm:text-base">
                      {/* Username (FaUser) */}
                      <p className="flex items-center gap-2">
                        <FaUser className="text-gray-500" />
                        <strong>Username:</strong>{" "}
                        {loggedInStudent?.studentName}
                      </p>

                      {/* Session (Changed to FaCalendarAlt) */}
                      <p className="flex items-center gap-2">
                        <FaCalendarAlt className="text-gray-500" />
                        <strong>Session:</strong> {loggedInStudent?.session}
                      </p>

                      {/* Mobile (Changed to FaMobileAlt) */}
                      <p className="flex items-center gap-2">
                        <FaMobileAlt className="text-gray-500" />
                        <strong>Mobile:</strong>{" "}
                        {loggedInStudent?.guardianPhone}
                      </p>

                      {/* Roll (Changed to FaHashtag) */}
                      <p className="flex items-center gap-2">
                        <FaHashtag className="text-gray-500" />
                        <strong>Roll:</strong>{" "}
                        {loggedInStudent?.studentRollNumber}
                      </p>

                      {/* Reg. No (Changed to FaIdCard) */}
                      <p className="flex items-center gap-2">
                        <FaIdCard className="text-gray-500" />
                        <strong>Reg. No:</strong>{" "}
                        {loggedInStudent?.studentRegistrationNumber}
                      </p>

                      {/* Institute (Changed to FaUniversity) */}
                      <p className="flex items-center gap-2">
                        <FaUniversity className="text-gray-500" />
                        <strong>Institute:</strong> {loggedInStudent?.institute}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
            {/* --- End Student Profile Details --- */}

            {/* --- REVISED Subject Selection Area --- */}
            <motion.div variants={itemVariants} className="mt-8">
              <h3
                // Primary Accent Text (Cyan) and Secondary Accent Icon (Amber)
                className="text-xl sm:text-2xl font-bold text-indigo-700 mb-4 flex items-center gap-2 border-b border-gray-300 pb-2"
              >
                <FaBookOpen className="text-amber-500" /> Exam Subject
              </h3>

              {hasAvailableSubject ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredSubjects.map((subject) => (
                    <motion.button
                      key={subject}
                      onClick={() => setSelectedSubject(subject)}
                      className={`py-2 px-3 rounded-lg font-medium text-sm sm:text-base transition duration-200 ease-in-out ${getSubjectButtonClasses(
                        subject
                      )}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {subject}
                    </motion.button>
                  ))}
                </div>
              ) : (
                <p className="text-red-500 font-semibold text-lg p-4 bg-red-50 rounded-lg border border-red-300">
                  Questions for your subject ({studentCourse || "N/A"}) are not
                  available.
                </p>
              )}
            </motion.div>
            {/* --- END REVISED Subject Selection Area --- */}

            {/* --- PREP GUIDE INSERTED HERE --- */}
            <PrepGuide />
            {/* ---------------------------------- */}

            {/* Start Exam Button */}
            {!loggedInStudent.finalscore ? (
              <motion.button
                onClick={startExam}
                variants={itemVariants}
                disabled={isStartDisabled || !hasAvailableSubject}
                // Secondary Accent Button (Amber)
                className={`mt-8 w-full py-3 rounded-lg font-semibold text-lg transition duration-150 ease-in-out shadow-lg ${startButtonClasses}`}
              >
                {selectedSubject
                  ? `Start Exam: ${selectedSubject}`
                  : "Select a Subject to Start"}
              </motion.button>
            ) : (
              <motion.button
                disabled
                className="mt-8 w-full py-3 bg-red-500 text-white rounded-lg font-semibold text-lg opacity-80 cursor-not-allowed shadow-lg shadow-red-300/50"
              >
                Exam Already Taken. Final Score: {loggedInStudent.finalscore}
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  // RENDER THE LOGIN/SCOREBOARD VIEW (Two-Column)
  return (
    <div
      className={`flex items-start justify-center min-h-screen p-4 sm:p-8 ${darkBgGradient}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl my-auto">
        {/* --- LEFT SIDE: LOGIN FORM --- */}
        <motion.div
          className="w-full"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          {showModal ? (
            <div
              // Primary Accent Border/Shadow (Cyan)
              className="bg-white rounded-xl border-2 border-indigo-500 shadow-2xl shadow-indigo-300/50 w-full max-w-sm mx-auto p-6 sm:p-8"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5 sm:mb-6 border-b border-gray-300 pb-3">
                Student Login
              </h2>

              <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                // Primary Accent Focus (Cyan)
                className="w-full mb-3 sm:mb-4 px-4 py-2 sm:py-3 bg-white text-gray-800 placeholder-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out text-sm sm:text-base"
              />

              <input
                type="text"
                placeholder="Enter Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                // Primary Accent Focus (Cyan)
                className="w-full mb-5 sm:mb-6 px-4 py-2 sm:py-3 bg-white text-gray-800 placeholder-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out text-sm sm:text-base"
              />

              <button
                onClick={handleLogin}
                // Primary Accent Button (Cyan)
                className="w-full py-2 sm:py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition duration-150 ease-in-out shadow-lg shadow-indigo-300/50 text-sm sm:text-base"
              >
                Login
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="w-full mt-3 py-2 sm:py-3 bg-gray-400 text-gray-800 rounded-lg font-semibold hover:bg-gray-500 transition duration-150 ease-in-out text-sm sm:text-base"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="text-center bg-white p-6 rounded-xl shadow-lg border border-gray-300 max-w-sm mx-auto">
              <p className="text-gray-900 text-base sm:text-lg mb-4">
                You closed the login window.
              </p>
              <button
                onClick={() => setShowModal(true)}
                // Primary Accent Button (Cyan)
                className="py-2 px-4 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition duration-150 ease-in-out shadow-md shadow-indigo-300/50"
              >
                Open Login
              </button>
            </div>
          )}
        </motion.div>

        {/* --- RIGHT SIDE: SCOREBOARD --- */}
        <div className="w-full">
          <Scoreboard
            pastExamTakers={pastExamTakers}
            isLoading={isLoadingScores}
            isError={isScoresError}
          />
        </div>
      </div>
    </div>
  );
}
