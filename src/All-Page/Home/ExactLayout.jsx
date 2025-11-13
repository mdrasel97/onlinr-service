import React from "react";

const ExactLayout = () => {
  // --- COLOR MAPPING ---
  const PRIMARY_TEXT = "text-gray-800"; // Changed to a slightly softer black
  const ACCENT_RED = "text-red-600"; // Replaced indigo with red for the "About Us" heading part
  const BORDER_RED = "border-red-600"; // Replaced indigo border with red
  const CARD_BG = "bg-white"; // Main card background is white
  const MAIN_BG = "bg-white"; // Overall background a light gray
  const BORDER_GRAY = "border-gray-200";

  return (
    <div className={`flex justify-center py-10 ${MAIN_BG}`} id="aboutUs">
      <div className="max-w-7xl w-full  mx-4"> {/* Added horizontal padding */}
        <div
          className={`shadow-lg border ${BORDER_GRAY} overflow-hidden rounded-lg`} // Added rounded corners and softer shadow
        >
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Image Column (1/3 width on large screens), moved to the left as per the image */}
            <div className="lg:col-span-1 min-h-[300px] relative overflow-hidden">
              <img
                src="https://i.ibb.co.com/Df7Wz0XP/629af85d-e71f-4844-99d2-e4f4cd6fd1c5.jpg"
                alt="Office training session"
                className="w-full h-full object-cover"
                width={500}
                height={500}
              />
              {/* Removed the overlay and title overlay from the image as it's not in the example */}
            </div>

            {/* Content Column (2/3 width on large screens) */}
            <div className={`lg:col-span-2 p-6 lg:p-10 ${CARD_BG}`}>
              {/* Heading: About Us */}
              <div className="mb-6"> {/* Adjusted margin-bottom */}
                <h2 className={`font-bold text-3xl sm:text-4xl ${PRIMARY_TEXT}`}>
                  About <span className={`${ACCENT_RED}`}>Us</span>
                </h2>
                {/* Removed the hr line as it's not present in the example image */}
              </div>

              {/* Paragraphs */}
              <p className={`${PRIMARY_TEXT} text-lg leading-relaxed mb-4`}>
                Solid education templates are well organized and easy to understand Web
                building,responsive, unique and attractive templates. This template is absolute for
                school, kids school, high school, college, online education, university, training
              </p>
              <p className={`${PRIMARY_TEXT} text-lg leading-relaxed mb-6`}>
                education templates are truly responsive, colourful, eye-catching and attractive
                designs, among others that will help you to improve your brand value.Solid
                education templates are well organized and easy to understand Web
                building,responsive, unique and attractive templates. This template is absolute for
                school, kids school, high school, college, online education, university, training institute
              </p>

              {/* Read More Button */}
              <div>
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-md transition duration-300 ease-in-out shadow-md">
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExactLayout;