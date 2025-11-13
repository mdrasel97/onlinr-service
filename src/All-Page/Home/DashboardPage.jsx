// DashboardPage.jsx - Refactored with User's Dark Theme and New UI Structure
import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardPage() {
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 8; // Keeping 8 per page

  useEffect(() => {
    // NOTE: Replace with your actual API endpoint for production
    axios
      .get("https://work-two-one.vercel.app/cards")
      .then((res) => setCards(res.data))
      .catch((error) => console.error("Error fetching cards:", error)); // Added error handling
  }, []);

  const handleOpenModal = (card) => {
    setSelectedCard(card);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedCard(null);
    setIsModalOpen(false);
  };

  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCards = cards.slice(indexOfFirstCard, indexOfLastCard);
  const totalPages = Math.ceil(cards.length / cardsPerPage);

  // Framer Motion variants (adjusted for dark theme/new structure)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { scale: 0.9, opacity: 0, rotateX: 15 },
    visible: {
      scale: 1,
      opacity: 1,
      rotateX: 0,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  const modalVariants = {
    hidden: { opacity: 0, y: -50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 150, damping: 25 },
    },
    exit: { opacity: 0, y: 50, scale: 0.8 },
  };

  // Pagination component
  const renderPaginationButtons = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => setCurrentPage(i)}
          // Using Indigo-400 for current page indicator
          className={`w-10 h-10 rounded-full font-bold transition-all duration-300 shadow-lg ${
            i === currentPage
              ? "bg-indigo-600 text-gray-100 ring-2 ring-indigo-400" // Active button: Indigo-600 background, ring-indigo-400
              : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-indigo-400 border border-gray-700" // Inactive: Dark gray, subtle hover
          }`}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  // --- UI Structure Changes ---

  return (
    // Main Background: bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950
    <div className={` `}>
      <div className="max-w-7xl w-full px-4 mx-auto space-y-12 bg-white border border-gray-200">
        {/* Header: Futuristic Title Block - text-indigo-400, border-pink-500 */}
        <header className="py-6 border-b-4 border-pink-500/50 relative">
          <h1 className="text-4xl md:text-5xl font-extrabold text-center text-indigo-400 tracking-wide uppercase">
            <span className="relative z-10">Institute Gallery</span>
          </h1>
          {/* Decorative Glitch/Glow Effect */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-1 bg-indigo-500/50 blur-md"></div>
        </header>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mx-auto perspective-1000" // Added perspective for 3D effect
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Card Component: Frosted Glass / Dark Card Style */}
          {currentCards.map((card) => (
            <motion.div
              key={card._id}
              // Card BG: bg-gray-800, bg-opacity-80, backdrop-blur-sm (Frosted Glass)
              // Hover Shadow: Primary Accent Indigo, Border: border-gray-700
              className="rounded-xl bg-indigo-700 bg-opacity-80 backdrop-blur-sm p-6 pb-5 transition-all duration-500 transform border border-gray-700 shadow-xl
                hover:scale-105 hover:border-indigo-500 hover:shadow-indigo-500/40 cursor-pointer will-change-transform"
              variants={cardVariants}
              onClick={() => handleOpenModal(card)}
              whileHover={{ y: -5, x: 0, transition: { duration: 0.2 } }}
            >
              {/* Card Title: text-indigo-400 */}
              <h2 className="font-extrabold text-xl text-center mb-4 text-white border-b border-gray-700 pb-2">
                {card.title}
              </h2>
              <div className="flex flex-col items-center mb-4">
                {/* Card Name/Text: text-gray-300 */}
                <p className="mb-3 font-medium text-gray-100 text-sm italic">
                  {card.name}
                </p>
                <img
                  src={card.image}
                  alt={card.title}
                  // Image Border: Secondary Accent Pink (border-pink-500)
                  className="w-full h-40 object-cover rounded-lg border-2 border-pink-500 shadow-md"
                />
              </div>
              <button
                // Button BG: bg-indigo-600, Hover: hover:bg-indigo-700
                className="mt-4 px-6 py-2 rounded-lg bg-indigo-600 text-gray-100 font-bold text-sm w-full hover:bg-indigo-700 transition-colors duration-200 shadow-lg shadow-indigo-500/30"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent card onClick from firing
                  handleOpenModal(card);
                }}
              >
                View Details
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Pagination Controls - Dark theme with Indigo/Pink accents */}
        <div className="flex justify-center items-center gap-2 mt-10 flex-wrap pt-8 border-t border-gray-700 pb-4">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            // Button BG: bg-indigo-600, Hover: hover:bg-indigo-700
            className="px-5 py-2 bg-indigo-600 text-gray-100 rounded-full disabled:opacity-50 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30 text-sm font-semibold"
          >
            ← Previous Page
          </button>

          {/* Page Number Buttons */}
          <div className="flex gap-2 mx-4">{renderPaginationButtons()}</div>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            // Button BG: bg-indigo-600, Hover: hover:bg-indigo-700
            className="px-5 py-2 bg-indigo-500 text-gray-100 rounded-full disabled:opacity-50 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30 text-sm font-semibold"
          >
            Next Page →
          </button>
        </div>
      </div>

      {/* Modal - Enhanced Dark Theme */}
      <AnimatePresence>
        {isModalOpen && selectedCard && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 bg-gray-950/90 backdrop-blur-md p-4"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={modalVariants}
          >
            <motion.div
              // Modal BG: Deepest Dark (gray-900), Border: Pink-500
              className="bg-gray-900 rounded-2xl max-w-3xl w-full p-8 relative max-h-[95vh] overflow-y-auto shadow-2xl shadow-pink-500/30 border-2 border-pink-500"
              variants={modalVariants}
            >
              <button
                onClick={handleCloseModal}
                // Close button text: text-gray-200, hover:text-pink-400
                className="absolute top-4 right-4 text-gray-200 hover:text-pink-400 text-4xl transition-colors font-light"
              >
                &times;
              </button>

              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/2">
                  <img
                    src={selectedCard.image}
                    alt={selectedCard.title}
                    // Image Border: Indigo-400
                    className="w-full h-auto max-h-80 object-cover rounded-xl border-4 border-indigo-400 shadow-lg"
                  />
                </div>
                <div className="md:w-1/2">
                  <h2 className="text-4xl font-extrabold mb-3 text-pink-400 border-b-2 border-indigo-500 pb-2">
                    {selectedCard.title}
                  </h2>
                  <p className="mb-6 text-gray-400 italic">
                    {selectedCard.name || "Unknown Entity"}
                  </p>

                  <h3 className="font-bold text-indigo-400 mt-4 text-xl">
                    Data Fields:
                  </h3>
                  <p className="mb-3 text-gray-200 text-lg">
                    <span className="font-semibold text-gray-300">Name:</span>{" "}
                    {selectedCard.name || "N/A"}
                  </p>

                  <h3 className="font-bold text-indigo-400 text-xl mt-4">
                    Associated Artifacts:
                  </h3>
                  <ul className="list-disc list-outside text-gray-300 text-base leading-relaxed pl-6 space-y-1">
                    {selectedCard.items?.length > 0 ? (
                      selectedCard.items.map((item, i) => (
                        <li key={i} className="text-gray-200">
                          <span className="text-pink-400 mr-2">•</span>
                          {item}
                        </li>
                      ))
                    ) : (
                      <li className="text-gray-400">
                        No specific artifacts listed.
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
