// src/components/ImpactNumbers.jsx
import React from "react";
import CountUp from "react-countup";
// Import specific icons from react-icons/fi (Feather Icons)
import { FiBookOpen, FiBriefcase, FiZap, FiTarget } from "react-icons/fi";

const ImpactNumbers = () => {
  const impactData = [
    {
      id: 1,
      end: 30000,
      label: "Course Completed",
      // --- React Icon Component ---
      Icon: FiBookOpen, 
      // --------------------------
      valueColor: "text-yellow-500", // Greenish-Yellow value (from image)
      iconBackground: "bg-blue-100", // Light blue background
      iconColor: "text-blue-500", // Medium blue icon color
    },
    {
      id: 2,
      end: 22996,
      label: "Job Placements",
      // --- React Icon Component ---
      Icon: FiTarget, // Represents job search/goal
      // --------------------------
      valueColor: "text-indigo-600", // Indigo value (from image/your theme)
      iconBackground: "bg-indigo-100",
      iconColor: "text-indigo-600",
    },
    {
      id: 3,
      end: 22448,
      label: "Successful Freelancers",
      // --- React Icon Component ---
      Icon: FiBriefcase, 
      // --------------------------
      valueColor: "text-pink-600", // Pink value (from image/your theme)
      iconBackground: "bg-pink-100",
      iconColor: "text-pink-500",
    },
    {
      id: 4,
      end: 548,
      label: "New Entrepreneurs",
      // --- React Icon Component ---
      Icon: FiZap, // Represents new ideas/spark
      // --------------------------
      valueColor: "text-yellow-600", // Yellow/Orange value (from image)
      iconBackground: "bg-blue-100",
      iconColor: "text-blue-500",
    },
  ];

  const ImpactCard = ({ item }) => {
    // Destructure Icon component for easy use
    const IconComponent = item.Icon; 

    return (
      <div
        className="w-full p-4 md:p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
      >
        <div className="flex flex-col items-center text-center h-full">

          {/* Icon Section: Now renders the imported React Icon component */}
          <div
            className={`flex items-center justify-center h-16 w-16 mb-6 rounded-full ${item.iconBackground}`}
            aria-label={`Icon for ${item.label}`}
          >
            {/* Render the React Icon Component with dynamic color and size */}
            <IconComponent className={`${item.iconColor} text-3xl`} />
          </div>

          {/* Animated Number */}
          <p
            className={`${item.valueColor} font-bold text-4xl md:text-5xl tracking-tighter`}
          >
            <CountUp
              start={1000}
              end={item.end}
              duration={200.5}
              separator=","
              suffix="+"
              enableScrollSpy={true}
              scrollSpyOnce={true}
            />
          </p>

          {/* Label */}
          <p className="text-gray-700 text-lg mt-2 font-medium">
            {item.label}
          </p>
        </div>
      </div>
    );
  };

  return (
    // Section BG: Light background matching the image
    <section className="py-20  text-gray-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* --- Title Block (Clean Style) --- */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-700 mb-2">
            Our Impact in Numbers
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real stories, real success — discover how far our students have come
          </p>
        </div>

        {/* --- Card Grid --- */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {impactData.map((item) => (
            <ImpactCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactNumbers;