import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { FiClock, FiCheckCircle, FiXCircle } from "react-icons/fi";
import useAxiosSecure from "../../CustomHooks/useAxios";
import { Link } from "react-router";

// 30 minutes in seconds (30 * 60)
const EXAM_DURATION = 1800;

export default function ExamPage({
  loggedInStudent,
  subjectName,
  allQuestions,
  onExamEnd,
}) {
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
  const [examFinished, setExamFinished] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(0);
  const axiosSecure = useAxiosSecure();

  // --- Helper Functions ---
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const pad = (num) => (num < 10 ? "0" + num : num);
    return `${pad(minutes)}:${pad(remainingSeconds)}`;
  };

  const handleOptionChange = (questionId, option) => {
    if (examFinished) return;
    setUserAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: option,
    }));
  };

  // 1. Memoized function for calculating and submitting score
  const submitExam = useCallback(
    async (answers) => {
      let finalScore = 0;
      questions.forEach((q) => {
        if (answers[q.id] === q.answer) {
          finalScore += 1;
        }
      });

      setScore(finalScore);
      setExamFinished(true);

      // API INTEGRATION
      try {
        const studentId = loggedInStudent?._id;

        if (!studentId) return;

        const updatePayload = {
          finalscore: finalScore,
          lastExamSubject: subjectName,
          examSubmissionDate: new Date().toISOString(),
        };

        await axiosSecure.patch(`/StudentsList/${studentId}`, updatePayload);
      } catch (error) {
        console.error("Failed to update student score:", error);
      }
    },
    [axiosSecure, loggedInStudent, questions, subjectName]
  );

  const handleSubmit = () => {
    submitExam(userAnswers);
  };

  // --- Question Filtering Logic ---
  useEffect(() => {
    if (allQuestions.length > 0 && subjectName) {
      const filtered = allQuestions.filter(
        (q) => q.subjectName === subjectName
      );
      setQuestions(filtered);
      setIsLoading(false);
    } else {
      setIsLoading(false); // Can be set to false if filtering results in no questions
    }
  }, [allQuestions, subjectName]);

  // 2. Timer Logic (References submitExam)
  useEffect(() => {
    if (examFinished || isLoading || questions.length === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          submitExam(userAnswers);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [examFinished, isLoading, questions, userAnswers, submitExam]);

  // --- Styling and Motion (REFRESHED LIGHT THEME) ---
  const backgroundClasses = "bg-white"; // Soft, light background
  const cardClasses =
    "bg-white rounded-xl shadow-2xl border border-gray-300 p-6 sm:p-8 lg:p-10 w-full max-w-4xl"; // Clean white card

  const questionVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, type: "spring" },
    },
  };

  const optionVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
      },
    }),
  };

  // --- Render Helper Functions ---
  const getOptionClasses = (questionId, option) => {
    const isSelected = userAnswers[questionId] === option;
    const isCorrect =
      option === questions.find((q) => q.id === questionId)?.answer;

    let baseClasses =
      "block text-gray-800 rounded-lg p-3 cursor-pointer transition-all duration-200 text-sm sm:text-base border hover:shadow-lg";

    // Normal/Active State (Light theme: focused indigo)
    if (!examFinished) {
      if (isSelected) {
        // Selected: High-contrast indigo fill
        return (
          baseClasses +
          " bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-300/50 hover:bg-indigo-700"
        );
      } else {
        // Unselected: White with light gray border, slight indigo hover
        return (
          baseClasses +
          " bg-white border-gray-300 hover:bg-indigo-50 hover:border-indigo-400"
        );
      }
    }
    // Finished/Review State (Light theme: using high-contrast colors)
    else {
      if (isCorrect) {
        // Correct answer: Light green background
        return (
          baseClasses +
          " bg-green-100 border-green-500 text-green-800 shadow-md opacity-90 cursor-default"
        );
      } else if (isSelected) {
        // Incorrect selection: Light red background
        return (
          baseClasses +
          " bg-red-100 border-red-500 text-red-800 shadow-md opacity-90 cursor-default"
        );
      } else {
        // Unselected/Incorrect option: Muted white
        return (
          baseClasses +
          " bg-white border-gray-300 text-gray-500 opacity-50 cursor-default"
        );
      }
    }
  };

  const renderResultBadge = (questionId) => {
    if (!examFinished) return null;
    const q = questions.find((q) => q.id === questionId);
    const isCorrect = userAnswers[q.id] === q.answer;

    if (isCorrect) {
      return (
        <FiCheckCircle className="text-green-600 w-6 h-6 ml-4 flex-shrink-0" />
      );
    } else {
      return <FiXCircle className="text-red-600 w-6 h-6 ml-4 flex-shrink-0" />;
    }
  };

  // --- Conditional Renders ---

  if (isLoading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${backgroundClasses}`}
      >
        <p className="text-indigo-700 text-2xl animate-pulse">
          Preparing {subjectName} exam...
        </p>
      </div>
    );
  }

  // Render No Questions Found
  if (questions.length === 0) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${backgroundClasses}`}
      >
        <div className={cardClasses + " text-center"}>
          <h1 className="text-3xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-gray-700">
            No questions were found for the subject: **{subjectName}**.
          </p>
          <button
            onClick={onExamEnd}
            className="mt-8 py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Render Result View
  if (examFinished) {
    return (
      <div
        className={`min-h-screen flex flex-col items-center py-12 px-4 ${backgroundClasses}`}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className={cardClasses + " max-w-5xl"}
        >
          <h1 className="text-4xl font-bold text-indigo-700 mb-2 border-b-2 border-pink-500 pb-3">
            Exam Results
          </h1>
          <p className="text-xl text-gray-700 mb-6">
            <span className="font-semibold text-indigo-700">
              {loggedInStudent?.studentName}
            </span>
            , your exam for **{subjectName}** is complete.
          </p>

          <div className="bg-indigo-50 p-6 rounded-lg mb-8 shadow-inner border border-indigo-200">
            <p className="text-3xl font-extrabold text-gray-900 flex items-center justify-center gap-4">
              Your Score:
              <span className="text-4xl text-pink-600">
                {score} / {questions.length}
              </span>
            </p>
          </div>

          <h2 className="text-2xl font-semibold text-indigo-700 mb-4 border-b border-gray-300 pb-2">
            Review Answers
          </h2>

          {questions.map((q, index) => (
            <motion.div
              key={q.id}
              className="mb-6 p-4 rounded-lg border border-gray-300 bg-white shadow-sm"
              initial="hidden"
              animate="visible"
              variants={questionVariants}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-3">
                <p className="font-bold text-gray-900 text-lg">
                  {index + 1}. {q.question}
                </p>
                {renderResultBadge(q.id)}
              </div>
              <p className="text-sm text-gray-500 italic mb-2">
                Your Selection:{" "}
                <span
                  className={
                    userAnswers[q.id] === q.answer
                      ? "text-green-600 font-semibold"
                      : "text-red-600 font-semibold"
                  }
                >
                  {userAnswers[q.id] || "No Answer"}
                </span>
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-bold text-indigo-600">
                  Correct Answer:
                </span>{" "}
                {q.answer}
              </p>
            </motion.div>
          ))}
          <Link to={"/"}>
            {" "}
            <button
              onClick={onExamEnd}
              className="mt-8 w-full py-3 bg-pink-600 text-white rounded-lg font-semibold text-lg hover:bg-pink-700 transition duration-150 ease-in-out shadow-lg shadow-pink-300/50"
            >
              Go to Home
            </button>
          </Link>
        </motion.div>
      </div>
    );
  }

  // Render Exam In-Progress View
  return (
    <div
      className={`min-h-screen flex flex-col items-center py-8 px-4 ${backgroundClasses}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={cardClasses}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-6 flex items-center justify-between border-b border-indigo-500 pb-4">
          <span className="text-indigo-700 text-sm">Exam:</span>{" "}
          <p className="text-sm">{subjectName}</p>
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-extrabold shadow-md ${
              timeLeft <= 300
                ? "bg-red-600 text-white animate-pulse"
                : "bg-indigo-600 text-white"
            }`}
          >
            <FiClock className="w-5 h-5" />
            <span className="text-xl">{formatTime(timeLeft)}</span>
          </div>
        </h1>

        <div className="space-y-8">
          {questions.map((q, index) => (
            <motion.div
              key={q.id}
              className="p-5 rounded-xl border border-gray-300 bg-white shadow-md"
              initial="hidden"
              animate="visible"
              variants={questionVariants}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {index + 1}.{" "}
                <span className="text-indigo-700">{q.question}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {q.options.map((option, optIndex) => (
                  <motion.label
                    key={optIndex}
                    htmlFor={`q${q.id}-${optIndex}`}
                    variants={optionVariants}
                    custom={optIndex}
                    className={getOptionClasses(q.id, option)}
                  >
                    <input
                      type="radio"
                      id={`q${q.id}-${optIndex}`}
                      name={`question-${q.id}`}
                      value={option}
                      checked={userAnswers[q.id] === option}
                      onChange={() => handleOptionChange(q.id, option)}
                      className="hidden"
                    />
                    {option}
                  </motion.label>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="mt-10 w-full py-4 bg-indigo-600 text-white rounded-lg font-bold text-xl hover:bg-indigo-700 transition duration-150 ease-in-out shadow-2xl shadow-indigo-300/50"
        >
          Submit Exam
        </button>
      </motion.div>
    </div>
  );
}
