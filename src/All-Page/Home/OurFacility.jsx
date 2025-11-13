import React from "react";
import { FaFlask, FaLaptopCode, FaCalculator, FaBookOpen } from "react-icons/fa"; // Importing icons from react-icons

const OurFacility = () => {
  // Data for the facility cards
  const facilities = [
    {
      icon: <FaFlask className="text-white text-4xl" />,
      title: "Science Lab",
      description:
        "It is imperative for schools to have the latest and high quality science lab supplies these days.",
    },
    {
      icon: <FaLaptopCode className="text-white text-4xl" />,
      title: "Computer Lab",
      description:
        "Computer labs at solid school create inclusive, structured learning environments where students can prepare for a tech-heavy future.",
    },
    {
      icon: <FaCalculator className="text-white text-4xl" />,
      title: "Math Lab",
      description:
        "Computer labs at solid school create inclusive, structured learning environments where students can prepare for a tech-heavy future.",
    },
    {
      icon: <FaBookOpen className="text-white text-4xl" />,
      title: "English Lab",
      description:
        "Listening and Speaking are the skills which require massive practice. Everyone associated with the child helps with the process and speed it up.",
    },
  ];

  return (
    <div className="bg-gray-100 py-16 max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-orange-600 font-semibold text-sm tracking-wide uppercase">
            POPULAR LIST
          </p>
          <h2 className="text-4xl font-bold text-gray-800 mt-2">Our Facility</h2>
        </div>

        {/* Facility Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-8 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-700 rounded-full flex items-center justify-center mb-6">
                {facility.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {facility.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {facility.description}
              </p>
            </div>
          ))}
        </div>

        {/* Pagination/Navigation Arrows */}
        <div className="flex justify-center mt-12 space-x-4">
          <button className="w-12 h-12 bg-gray-300 hover:bg-orange-500 hover:text-white text-gray-700 rounded-full flex items-center justify-center transition duration-300">
            &lt; {/* Left Arrow */}
          </button>
          <button className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center transition duration-300">
            &gt; {/* Right Arrow */}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OurFacility;