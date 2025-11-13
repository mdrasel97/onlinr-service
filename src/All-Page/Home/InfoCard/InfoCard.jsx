// DashboardPage.jsx - REVISED TO STACK CARDS VERTICALLY USING AXIOS FETCH
import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, User, ListChecks, ScrollText } from "lucide-react";

export default function DashboardPage() {
  const [cards, setCards] = useState([]); // Will hold the array of fetched cards
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null); // Holds content for the modal

  // --- COLOR MAPPING ---
  const PRIMARY_TEXT = "text-gray-800";
  const SECONDARY_TEXT = "text-gray-900";
  const MUTED_TEXT = "text-gray-600";
  const ACCENT_INDIGO = "text-indigo-600";
  const ACCENT_PINK = "text-red-500";
  const PRIMARY_BUTTON_BG = "bg-red-500";
  const PRIMARY_BUTTON_HOVER = "hover:bg-red-600";
  const CARD_BG_LIGHTER = "bg-white";
  const MAIN_BG = "bg-white";
  const BORDER_GRAY = "border-gray-300";
  const MODAL_OVERLAY_BG = "bg-gray-950/70";

  // --- Data Fetching Function (Original axios.get restored) ---
  useEffect(() => {
    // This assumes the endpoint now returns an array of cards for the stacked view
    axios.get("https://work-two-one.vercel.app/InfoCard").then((res) => {
      setCards(res.data);
      // Removed selection logic as there is no left navigation panel
    }).catch(error => {
      console.error("Error fetching card data:", error);
      // Optional: Set some fallback data here if the fetch fails
      setCards([]); 
    });
  }, []);

  const handleOpenModal = (cardData) => {
    setModalContent(cardData);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalContent(null);
  };

  // Framer Motion variants
  const panelVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 100 },
    },
    exit: { opacity: 0, scale: 0.8 },
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };
  console.log(cards);

  return (
    <div className={`py-6 ${MAIN_BG}`}>
      <div className="mx-auto max-w-7xl ">
        

        {/* --- Main Content Area (Stacked Cards) --- */}
        <div className="space-y-8">
          {cards.length > 0 ? (
            cards.map((card, index) => (
              <motion.div
                key={card._id || index} // Use _id if available, fallback to index
                variants={panelVariants}
                initial="hidden"
                animate="visible"
                className={`shadow-xl border ${BORDER_GRAY} rounded-lg overflow-hidden ${CARD_BG_LIGHTER}`}
              >
                {/* Detail Panel - Styled to look like the Director Message Card */}
                <div className={`p-6 h-full flex flex-col justify-start`}>
                  <div className="grid md:grid-cols-3 gap-8 items-start">
                    {/* Image Column (1/3 width, left) */}
                    <div className="md:col-span-1 flex flex-col items-center">
                      <img
                        src={card.image || "placeholder-image.jpg"} // Use fallback if image is missing
                        alt={card.title}
                        className={`w-full max-w-[200px] h-auto object-cover rounded-md shadow-lg`}
                      />
                      {/* Name/Title Box (Matching the dark box in the image) */}
                      <div className="mt-[-2rem] bg-gray-800 text-center p-2 pt-6 shadow-md w-full max-w-[200px]">
                        <p className="text-xl font-semibold text-gray-100">
                          {card.name || "N/A"}
                        </p>
                        <p className="text-sm font-light text-red-400">
                          {card.role || "Details"}
                        </p>
                      </div>
                    </div>

                    {/* Text Column (2/3 width, right) */}
                    <div className="md:col-span-2">
                      <p
                        className={`text-sm font-semibold ${ACCENT_PINK} uppercase mb-1`}
                      >
                        {card.category || "General Information"}
                      </p>
                      <h2
                        className={`text-4xl font-extrabold ${PRIMARY_TEXT} mb-6`}
                      >
                        {card.title || "Untitled Card"}
                      </h2>

                      {/* Main Text Content */}
                      <p
                        className={`${SECONDARY_TEXT} text-base leading-relaxed mb-6 whitespace-pre-wrap`}
                      >
                        {card.items[0] || card.content || "No detailed content provided for this card."}
                      </p>
                      <p
                        className={`${SECONDARY_TEXT} text-base leading-relaxed mb-6 whitespace-pre-wrap`}
                      >
                        {card.items[1] || card.content || "No detailed content provided for this card."}
                      </p>

                      {/* Read More Button */}
                      <button
                        onClick={() => handleOpenModal(card)}
                        className={`inline-flex items-center px-6 py-2 rounded-md text-white font-medium text-base ${PRIMARY_BUTTON_BG} ${PRIMARY_BUTTON_HOVER} transition-colors shadow-lg`}
                      >
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-20 border border-dashed border-gray-400 rounded-lg bg-gray-50">
                Loading cards or no data available from the backend.
            </p>
          )}
        </div>
      </div>

      {/* Full Details Modal */}
      <AnimatePresence>
        {isModalOpen && modalContent && (
          <motion.div
            className={`fixed inset-0 flex items-center justify-center z-50 ${MODAL_OVERLAY_BG} backdrop-blur-md p-4`}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={backdropVariants}
          >
            <motion.div
              className={`relative bg-white rounded-2xl max-w-3xl w-full p-8 max-h-[90vh] overflow-y-auto shadow-2xl border ${BORDER_GRAY} `}
              variants={modalVariants}
            >
              <button
                onClick={handleCloseModal}
                className={`absolute top-4 right-4 ${ACCENT_INDIGO} hover:text-indigo-700 text-3xl transition-colors p-1 rounded-full hover:bg-gray-200`}
              >
                <X className="w-6 h-6" />
              </button>

              <h2
                className={`text-3xl font-extrabold mb-4 ${ACCENT_INDIGO} border-b ${BORDER_GRAY} pb-2`}
              >
                Full Details: {modalContent.title || "Untitled"}
              </h2>

              <div className="space-y-4">
                <img
                  src={modalContent.image || "placeholder-image.jpg"}
                  alt={modalContent.title}
                  className={`w-full h-48 object-cover rounded-xl border-4 border-indigo-500 shadow-lg`}
                />

                <p className={`${SECONDARY_TEXT} whitespace-pre-wrap`}>
                  {modalContent.fullText || modalContent.content || "No extended details available."}
                </p>

                {/* You might want to display items here if your card data had them */}
                {modalContent.items && modalContent.items.length > 0 && (
                  <>
                    <h3 className={`font-semibold ${PRIMARY_TEXT} pt-2`}>
                      Key Items:
                    </h3>
                    <ul
                      className={`list-disc list-inside ${MUTED_TEXT} text-base leading-relaxed ml-2`}
                    >
                      {modalContent.items?.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}