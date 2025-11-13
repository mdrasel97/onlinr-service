import React, { useState, useEffect } from "react";
import { Loader2, ChevronRight, Dot } from "lucide-react"; // Keep imports, will use ChevronRight for the list style
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const BranchMessageBoardListStyle = () => {
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSheets = async () => {
      try {
        const res = await fetch(
          "https://work-two-one.vercel.app/api/noticeboardyourpdf"
        );
        const result = await res.json();
        if (result.success) {
          const sortedSheets = result.data.sort(
            (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
          );
          setSheets(sortedSheets);
        } else {
          console.error("Failed to fetch:", result.error);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSheets();
  }, []);

  const extractUrl = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = text?.match(urlRegex);
    return urls ? urls[0] : null;
  };

  const cleanText = (text) => {
    const textOnly =
      text?.replace(/https?:\/\/[^\s]+/g, "").trim() ||
      "  -> আপনার জন্য নতুন বার্তা আছে।";
    return textOnly.length > 120
      ? textOnly.substring(0, 120) + "..."
      : textOnly;
  };

  // --- NEW COLOR MAPPING FOR IMAGE MATCHING ---
  const PRIMARY_TEXT = "text-gray-800"; // Dark text
  const SECONDARY_TEXT = "text-gray-500"; // Muted text/loader text
  const ACCENT_GREEN = "text-green-700"; // Primary accent color (Green for the globe and arrows)
  const ACCENT_GREEN_HOVER = "hover:text-green-800";
  const BORDER_LIGHT = "border-gray-200";
  // The 'সকল' button appears to be a dark green/black button with white text
  const BUTTON_BG = "bg-gray-700";
  const BUTTON_HOVER_BG = "hover:bg-gray-800";
  const CARD_BG = "bg-white"; // Solid white card background
  const MAIN_BG = "bg-gray-50"; // Light background for the overall page/container

  // Framer Motion Variants - unchanged, only class names change
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 10 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    // Outer BG: Light background
    <div className={`max-w-7xl mx-auto ${MAIN_BG} py-4`}>
      {/* Main Container Card - The image seems to show the list *inside* a lighter content area */}
      <motion.div
        // Removed semi-transparent and dark-themed classes
        className={`${CARD_BG} shadow-md overflow-hidden my-4 border ${BORDER_LIGHT}`}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex">
          {/* Left Globe Image Section - Custom width to match the visual proportion */}
          <div className="w-1/4 max-w-[190px] flex-shrink-0 relative">
            {/* Using a placeholder for the green globe image */}
            {/* The image in the prompt is a simple green globe/sphere that causes the background to look slightly off-white on the left edge. */}
            <div className="h-full  flex items-start justify-center absolute ">
              <img
                // Placeholder image for the green globe look
                 src="https://i.ibb.co.com/qPycJ8C/green-earth-crop.jpg"
                alt="Notice Board Globe"
                // The image in the prompt is not circular but a side view of a globe/sphere.
                className="w-40 h-40 object-cover  " 
              />
            </div>
          </div>

          {/* Right Content Section - Main Notice Board */}
          <div className="flex-grow p-4 md:p-6 pl-0"> 
            {/* ## Header Section ## */}
            <div className="flex items-center gap-3 mb-6">
              {/* Header Text: Primary Dark Text */}
              <h2
                className={`text-xl md:text-3xl font-extrabold ${PRIMARY_TEXT}`}
              >
                নোটিশ বোর্ড
              </h2>
            </div>
            {/* Horizontal line is thin and subtle in the image */}
            <hr className={`mb-6 border-gray-900`} />

            {/* ## Content Section ## */}
            {loading ? (
              <div className="flex items-center justify-center h-32">
                {/* Loader: Accent Green */}
                <Loader2
                  className={`w-8 h-8 text-green-600 animate-spin mr-2 font-extrabold`}
                />
                <p className={`text-base ${SECONDARY_TEXT}`}>
                  বার্তা লোড হচ্ছে...
                </p>
              </div>
            ) : sheets.length === 0 ? (
              <div
                className={`h-32 flex items-center justify-center text-base ${SECONDARY_TEXT}`}
              >
                কোনো বার্তা পাওয়া যায়নি 📭
              </div>
            ) : (
              // Notice List - List style in the image is simple text with a green triangle/chevron
              <motion.div
                className="grid grid-cols-1 gap-2" // Reduced gap for tighter list look
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {/* Only showing the first 5 items to match the snippet look */}
                {sheets.slice(0, 5).map((sheet, index) => {
                  const fullSuggestion = sheet.suggestion || "";
                  const url = extractUrl(fullSuggestion);
                  const textDisplay = cleanText(fullSuggestion);

                  return (
                    // Individual Notice Item
                    <motion.div
                      key={sheet._id || index}
                      variants={itemVariants}
                      whileHover={{ opacity: 0.95 }} // Simple opacity change on hover
                      className={`cursor-pointer transition-all duration-150`}
                      onClick={() => {
                        if (url) {
                          window.open(url, "_blank");
                        } else {
                          // console.log("No URL found for this notice.");
                        }
                      }}
                    >
                      <div className="flex items-start">
                        {/* Accent Chevron Right for the green triangle bullet point */}
                        <ChevronRight
                          className={`w-7 h-7 ${ACCENT_GREEN} flex-shrink-0 mt-1 font-extrabold`} // Green chevron
                        />
                        <div
                          className={`text-sm md:text-base ${PRIMARY_TEXT} leading-relaxed ml-1 ${ACCENT_GREEN_HOVER}`} // Adjusted spacing and added hover effect
                        >
                          {/* Removed the '[name]' wrapper as the original image doesn't show it */}
                          {textDisplay}
                        </div>
                      </div>
                      {/* Added a subtle line below the list item, often seen in this style of notice board */}
                      <hr className="mt-2 border-gray-700 border-dotted" />
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {/* ## Button Section ## */}
            <div className="text-right mt-8">
              {/* Note: The 'সকল' text in the image is small, dark, and positioned to the bottom right. I'll make a smaller, darker button to match. */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <NavLink
                  to="/AllTable"
                  // Small, dark button to mimic the 'সকল' link from the image
                  className={`px-4 py-2 ${BUTTON_BG} text-white text-sm font-light ${BUTTON_HOVER_BG} transition-all shadow-md inline-flex items-center`}
                >
                  সকল
                  <ChevronRight className="w-4 h-4 ml-0.5" />
                </NavLink>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BranchMessageBoardListStyle;