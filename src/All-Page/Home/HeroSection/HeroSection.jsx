import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Simple custom hook for typing effect (kept unchanged)
const useTypingEffect = (text, speed = 50) => {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (!text) return;

    setIsFinished(false);
    let i = 0;
    const typingInterval = setInterval(() => {
      setDisplayText(text.substring(0, i + 1));
      i++;
      if (i === text.length) {
        clearInterval(typingInterval);
        setIsTyping(false);
        setIsFinished(true);
      }
    }, speed);

    return () => clearInterval(typingInterval);
  }, [text, speed]);

  return { displayText, isTyping, isFinished };
};

export default function HeroSection() {
  const headingText = "Master the digital world. Code your own career path.";
  const paragraphText =
    "Ignite your potential with cutting-edge technical courses. Real-world skills, real career opportunities. Enroll today!";

  const [showParagraph, setShowParagraph] = useState(false);

  const { displayText: typedHeading, isFinished: headingFinished } =
    useTypingEffect(headingText, 50);

  useEffect(() => {
    if (headingFinished) setShowParagraph(true);
  }, [headingFinished]);

  const { displayText: typedParagraph } = useTypingEffect(
    showParagraph ? paragraphText : "",
    30
  );

  // --- COLOR MAPPING (Unchanged) ---
  const PRIMARY_TEXT = "text-gray-100";
  const ACCENT_INDIGO = "text-indigo-400";
  const PRIMARY_BUTTON_BG = "bg-gray-900";
  const PRIMARY_BUTTON_HOVER = "hover:bg-indigo-700";
  const CARD_BG = "bg-indigo-700 bg-opacity-80 backdrop-blur-sm";
  const MAIN_BG = "bg-white";
  const RING_COLOR = "ring-gray-950";
  const RING_HOVER = "hover:ring-indigo-500"; 
  // --- END COLOR MAPPING ---


  // Framer Motion Variants (Adjusted for new layout)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }, // Slightly faster stagger for cleaner entry
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 }, // Increased y-offset for dramatic entry
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
  };
  const avatarGroupVariants = {
      hidden: { opacity: 0, x: -50 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.5 } } // Group slides in
  };
  const imageVariants = {
    // Individual avatar bounce/scale on hover remains
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  return (
    // Outer BG: bg-gray-950
    <div className={`relative ${MAIN_BG}`}>
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-5"
          src="https://d33wubrfki0l68.cloudfront.net/1e0fc04f38f5896d10ff66824a62e466839567f8/699b5/images/hero/3/background-pattern.png"
          alt="Background pattern"
        />
      </div>

      {/* Main Section BG: Use Card BG (Semi-transparent dark gray) */}
      <section 
        className={`relative w-full py-16 lg:py-24 z-10 ${CARD_BG} shadow-2xl shadow-indigo-950/70 max-w-7xl mx-auto  border border-gray-700`}
      >
        <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:items-center lg:grid-cols-1">
            {/* Text & Typing Section - Now centered and dominant */}
            <motion.div
              className="text-center md:px-16"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.div
                variants={itemVariants}
                className="max-w-4xl mx-auto"
              >
                {/* Heading Text: Primary Light Text */}
                <h1 className={`text-4xl ${PRIMARY_TEXT} font-extrabold leading-tight sm:text-6xl lg:text-7xl font-sans drop-shadow-lg shadow-indigo-900`}>
                  {typedHeading}
                </h1>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="mt-6 max-w-3xl mx-auto"
              >
                {/* Paragraph Text: Primary Light Text */}
                <p className={`text-xl md:text-2xl font-sans ${PRIMARY_TEXT} drop-shadow-md shadow-gray-900`}>
                  {typedParagraph}
                </p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex justify-center mt-12"
              >
                <a
                  href="#"
                  // Button BG: Primary Accent Indigo
                  className={`inline-flex items-center justify-center px-10 py-4 font-bold text-white text-lg  transition-colors duration-300 ${PRIMARY_BUTTON_BG} ${PRIMARY_BUTTON_HOVER} shadow-2xl shadow-indigo-900/50 transform hover:scale-105`}
                >
                  Start Your Journey
                </a>
              </motion.div>
            </motion.div>
          </div>
          
          {/* Student Avatars Section - Moved to a separate, centered block */}
          <motion.div
            className="mt-16 pt-8 border-t border-gray-700/50 flex flex-col items-center"
            variants={avatarGroupVariants}
            initial="hidden"
            animate="visible"
          >
              <motion.div
                  className="flex justify-center flex-shrink-0 -space-x-4 overflow-hidden"
                  initial="hidden"
                  animate="visible"
                  variants={containerVariants}
              >
                  {[
                      "https://i.ibb.co/svLW3g2r/Whats-App-Image-2025-09-07-at-9-25-21-AM.jpg",
                      "https://i.ibb.co/FqyJFwnH/Whats-App-Image-2025-09-07-at-9-25-05-AM.jpg",
                      "https://i.ibb.co/svLW3g2r/Whats-App-Image-2025-09-07-at-9-25-21-AM.jpg",
                      "https://i.ibb.co/FqyJFwnH/Whats-App-Image-2025-09-07-at-9-25-05-AM.jpg",
                      "https://i.ibb.co/svLW3g2r/Whats-App-Image-2025-09-07-at-9-25-21-AM.jpg",
                      "https://i.ibb.co/FqyJFwnH/Whats-App-Image-2025-09-07-at-9-25-05-AM.jpg",
                  ].map((src, index) => (
                      <motion.img
                          key={index}
                          className={`inline-block rounded-full w-16 h-16 ring-4 ${RING_COLOR} ${RING_HOVER} transition-colors duration-300 shadow-xl`}
                          src={src}
                          alt={`Student ${index + 1}`}
                          variants={imageVariants}
                          whileHover={{ scale: 1.2, zIndex: 10 }}
                      />
                  ))}
              </motion.div>
              <p className={`mt-4 text-lg font-medium ${ACCENT_INDIGO} text-center`}>
                  Join 1600+ students already mastering their future.
              </p>
          </motion.div>
          
        </div>
      </section>
    </div>
  );
}