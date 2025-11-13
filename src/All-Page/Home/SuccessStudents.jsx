// SuccessStudents.jsx - Refactored with Complex Data Stream / Alternating Panel Design
// Mobile View: Horizontal Scroll/Snap Carousel for uniqueness.
import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

// Helper Component for the Card Layout (No changes needed here, as structure is fine)
const TestimonialPanel = React.memo(({ student, index, handleOpenModal }) => {
  // Determine alignment based on index (0, 2, 4... is left; 1, 3, 5... is right)
  const isLeftAligned = index % 2 === 0;

  // Custom 3D-like hover effect for DESKTOP
  const hoverProps = isLeftAligned
    ? { rotateY: 3, x: 5 } // Slightly rotate right, move right
    : { rotateY: -3, x: -5 }; // Slightly rotate left, move left

  return (
    <motion.div
      key={student._id}
      onClick={() => handleOpenModal(student)}
      // Card Styling: Frosted Glass / Dark
      // MOBILE: Added flex-shrink-0 and w-11/12 for horizontal snap scroll
      className={`p-6 md:p-8 rounded-xl bg-indigo-700 bg-opacity-80 backdrop-blur-sm shadow-2xl border border-pink-500/50 transition-all duration-500 transform cursor-pointer perspective-1000 
                flex-shrink-0 w-11/12 sm:w-10/12 lg:w-4/5 lg:mx-auto snap-center 
                ${
                  // DESKTOP Alternating Margins
                  isLeftAligned ? "lg:mr-auto lg:ml-0" : "lg:ml-auto lg:mr-0"
                }`}
      initial={{
        opacity: 0,
        [isLeftAligned ? "x" : "x"]: isLeftAligned ? -50 : 50,
      }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={window.innerWidth >= 1024 ? hoverProps : {}} // Apply hover only on desktop
    >
      <div
        className={`flex flex-col ${
          isLeftAligned ? "md:flex-row" : "md:flex-row-reverse"
        } gap-6`}
      >
        {/* Student Image & Info Block (Fixed Width) */}
        <div className="flex-shrink-0 w-full md:w-1/3 text-center border-b md:border-b-0 md:border-r border-indigo-500/50 pb-4 md:pb-0 md:pr-6">
          <img
            src={student.image}
            alt={student.name}
            // Image Border: Primary Accent Indigo
            className="w-24 h-24 object-cover  mx-auto mb-3 border-4 border-indigo-400 shadow-lg shadow-indigo-500/30"
          />
          <h3 className="text-xl font-extrabold text-pink-400">
            {student.name}
          </h3>
          <p className="text-gray-100 text-sm font-medium">{student.title}</p>
        </div>

        {/* Testimonial Content Block (Flexible Width) */}
        <div className="flex-1">
          {/* Main Quote: text-gray-200, uses Indigo border */}
          <blockquote
            className={`text-gray-200 italic ${
              isLeftAligned ? "border-l-4" : "border-r-4"
            } border-indigo-500 pl-4 pr-4 mb-4 text-lg`}
          >
            &ldquo;
            {student.items[0].length > 200
              ? student.items[0].substring(0, 200) + "..."
              : student.items[0]}
            &rdquo;
          </blockquote>

          <button
            // Button BG: bg-indigo-600, Hover: hover:bg-indigo-700
            className={`mt-2 px-6 py-2 rounded-lg bg-indigo-600 text-gray-100 text-sm font-semibold hover:bg-indigo-700 transition duration-300 shadow-md shadow-indigo-500/30 w-full md:w-auto ${
              isLeftAligned ? "md:ml-0" : "md:mr-0"
            }`}
            onClick={(e) => {
              e.stopPropagation();
              handleOpenModal(student);
            }}
          >
            DECRYPT FULL RECORD &rarr;
          </button>
        </div>
      </div>
    </motion.div>
  );
});

// Main Component
export default function SuccessStudents() {
  const [successStudents, setSuccessStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 4;

  useEffect(() => {
    axios
      .get("https://work-two-one.vercel.app/successStudents")
      .then((res) => setSuccessStudents(res.data))
      .catch((err) => console.error("Error fetching students:", err));
  }, []);

  const handleOpenModal = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedStudent(null);
    setIsModalOpen(false);
  };

  const indexOfLast = currentPage * studentsPerPage;
  const indexOfFirst = indexOfLast - studentsPerPage;
  const currentStudents = successStudents.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(successStudents.length / studentsPerPage);

  // Modal Variants
  const modalVariants = {
    hidden: { opacity: 0, y: -100, rotateX: 10 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { type: "spring", stiffness: 100 },
    },
    exit: { opacity: 0, y: 100, rotateX: -10 },
  };

  return (
    // Main Background: bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950
    <div className={` py-3  text-gray-100 my-5`}>
      <div className="max-w-7xl mx-auto px-0 sm:px-4 space-y-12 bg-white border border-gray-200 shadow-2xl">
        {/* ## Header: Data Stream Title */}
        <header className="py-8 border-b-4 border-pink-500/50 relative text-center px-4 sm:px-0">
          <h1 className="text-3xl md:text-5xl font-black   text-indigo-400 uppercase">
            Students Testimonial
          </h1>
        </header>

        {/* --- */}

        {/* ## Content Section - UNIQUE MOBILE IMPLEMENTATION */}
        {/* On mobile (default), use horizontal scrolling with snap-x */}
        {/* On desktop (lg breakpoint), revert to the original alternating vertical stack */}
        <div
          // MOBILE: Horizontal Scroll/Snap Carousel
          // Removed fixed height; added overflow-x-auto, whitespace-nowrap, snap-x
          className="flex overflow-x-auto lg:block space-x-4 lg:space-x-0 snap-x snap-mandatory pb-4 lg:space-y-12 px-4 sm:px-8 lg:px-0"
        >
          <AnimatePresence mode="wait">
            {currentStudents.map((student, index) => (
              <TestimonialPanel
                key={student._id}
                student={student}
                index={index}
                handleOpenModal={handleOpenModal}
              />
            ))}
          </AnimatePresence>
        </div>
        {/* NOTE: Scrollbar is often hidden or subtle depending on OS/Browser, but the snap function still works. */}

        {/* --- */}

        {/* ## Pagination Controls: Complex Style */}
        <div className="flex flex-col items-center gap-4 pt-10 border-t-2 border-indigo-500/70 px-4 sm:px-0">
          <div className="text-gray-400 font-mono text-sm">
            Current Page Status:
          </div>

          <div className="flex items-center gap-4 w-full max-w-lg">
            {/* Previous Button */}
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              // Button BG: bg-pink-500, Hover: hover:bg-pink-400
              className="px-6 py-3 bg-pink-500 text-gray-900 rounded-lg disabled:opacity-30 hover:bg-pink-400 transition-colors shadow-lg font-extrabold text-lg flex-shrink-0"
            >
              &larr;
            </button>

            {/* Status Bar */}
            <div className="flex-1 h-3 rounded-full bg-gray-700 relative overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50"
                initial={{ width: 0 }}
                animate={{ width: `${(currentPage / totalPages) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold text-gray-200 mix-blend-difference">
                  {currentPage} / {totalPages}
                </span>
              </div>
            </div>

            {/* Next Button */}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              // Button BG: bg-pink-500, Hover: hover:bg-pink-400
              className="px-6 py-3 bg-pink-500 text-gray-900 rounded-lg disabled:opacity-30 hover:bg-pink-400 transition-colors shadow-lg font-extrabold text-lg flex-shrink-0"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* ## Modal - Full Data Overlay (No changes needed) */}
      <AnimatePresence>
        {isModalOpen && selectedStudent && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 bg-gray-950/95 backdrop-blur-xl p-4"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={modalVariants}
          >
            <motion.div
              // Modal BG: Deepest Dark (gray-900), Border: Pink-500
              className="bg-gray-900 rounded-2xl shadow-3xl shadow-pink-500/40 max-w-4xl w-full p-8 relative max-h-[95vh] overflow-y-auto border-4 border-pink-500"
              variants={modalVariants}
            >
              <button
                onClick={handleCloseModal}
                // Close button text: text-gray-200, hover:text-indigo-400
                className="absolute top-4 right-4 text-gray-200 hover:text-indigo-400 text-4xl transition duration-200 font-light z-10"
              >
                &times;
              </button>

              <div className="text-center pb-6 border-b border-indigo-500/50 mb-6">
                <h2 className="text-4xl font-black text-pink-400 uppercase tracking-wider">
                  {selectedStudent.name}
                </h2>
                <p className="text-indigo-400 text-xl font-mono mt-1">
                  {selectedStudent.title}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Image Panel */}
                <div className="md:col-span-1 flex justify-center">
                  <img
                    src={selectedStudent.image}
                    alt={selectedStudent.name}
                    className="w-full max-w-xs h-auto object-cover  border-4 border-indigo-400 shadow-lg"
                  />
                </div>

                {/* Testimonial & Data Panel */}
                <div className="md:col-span-2 space-y-6">
                  {/* Full Testimonial */}
                  <div className="p-4 border-l-4 border-pink-500 bg-gray-800/70 rounded-md">
                    <h3 className="font-bold text-indigo-400 mb-2">
                      FULL TESTIMONIAL LOG:
                    </h3>
                    <p className="text-gray-200 leading-relaxed text-base">
                      {selectedStudent.items[0]}
                    </p>
                  </div>

                  {/* Key Accomplishments */}
                  {selectedStudent.items?.length > 1 && (
                    <div className="p-4 border-l-4 border-indigo-500 bg-gray-800/70 rounded-md">
                      <h3 className="font-bold text-pink-400 mb-3">
                        SYSTEM ACHIEVEMENTS:
                      </h3>
                      <ul className="list-none text-gray-300 space-y-2">
                        {selectedStudent.items?.slice(1).map((item, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-indigo-400 mr-3 text-lg font-extrabold flex-shrink-0">
                              &#x25A0;
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
