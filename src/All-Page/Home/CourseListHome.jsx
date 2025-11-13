// CourseListHome.jsx - RENAMED AND STYLED TO MATCH "Popular Courses" IMAGE
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import useAxiosSecure from "../../CustomHooks/useAxios";
import LoadingSpinner from "../../Shared/LoadingSpinner";
// Importing icons needed for the course card footer
import { FaUser, FaClock, FaUsers, FaStar, FaTimes } from "react-icons/fa"; 

export default function CourseListHome() { // <--- COMPONENT NAME CHANGED HERE
  const [selectedProduct, setSelectedProduct] = useState(null);
  const axiosSecure = useAxiosSecure();

  // --- MOCK COURSE DATA FIELDS for footer (Used if your fetched data doesn't have these) ---
  const MOCK_AUTHOR = "John Doe";
  const MOCK_DURATION = "1.49 Hrs";
  const MOCK_STUDENTS = "30 Students";
  const MOCK_RATING = 4; // Out of 5
  const MOCK_REVIEW_COUNT = 123;
  
  const {
    isPending,
    error,
    data: allCourses = [],
  } = useQuery({
    queryKey: ["allCourses"],
    queryFn: async () =>
      await axiosSecure("/allCourses")
        .then((res) => res.data)
        .catch((err) => console.log(err)),
  });

  if (isPending) return <LoadingSpinner />;

  if (error)
    return (
      <div className="flex justify-center items-center h-screen bg-white text-red-600">
        An error has occurred: {error.message}
      </div>
    );

  const openModal = (product) => setSelectedProduct(product);
  const closeModal = () => setSelectedProduct(null);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <FaStar 
          key={i} 
          className={`w-4 h-4 ${i < fullStars ? 'text-blue-400' : 'text-gray-300'}`} 
        />
      );
    }
    return <div className="flex space-x-0.5">{stars}</div>;
  };
console.log(allCourses);

  return (
    // Component Container: BG: bg-white
    <div className=" max-w-7xl mx-auto bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
      
        {/* Header: Matches the 'Courses' separator and 'Popular Courses' title */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-2">
            <div className="w-10 h-0.5 bg-gray-400 mr-2 text-blue-500"></div>
            COURSES
            <div className="w-10 h-0.5 bg-gray-400 ml-2"></div>
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900">
            Popular Courses
          </h2>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {allCourses.slice(0, 9).map((course, index) => ( // Show up to 9 courses
            <article
              key={index}
              // Card: bg-white, subtle shadow, light gray border
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden 
                           transition-all duration-300 hover:shadow-xl hover:border-blue-300"
            >
              {/* Image Container: Relative for button overlay */}
              <div className="relative w-full h-48">
                {course.image && (
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-full h-full object-cover"
                  />
                )}
                {/* Overlay Buttons (Positioned at the bottom center of the image) */}
                <div className="absolute inset-x-0 bottom-4 flex justify-center space-x-3">
                  <button
                    onClick={() => openModal(course)}
                    // Button: White background, Light Blue Border, Blue Text
                    className="bg-white/90 text-blue-500 border border-blue-500 text-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-500 hover:text-white transition"
                  >
                    Read More
                  </button>
                  <button
                    // Assuming 'Join Now' is an action button
                    className="bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-600 transition"
                  >
                    Join Now
                  </button>
                </div>
              </div>

              <div className="p-4 pt-6 text-center">
                {/* Price and Rating Section */}
                <div className="mb-4">
                  <h3 className="text-3xl font-bold text-gray-900 mb-1">
                    ${course.price || "149.00"} 
                  </h3>
                  <div className="flex items-center justify-center space-x-2 text-gray-500">
                    {renderStars(MOCK_RATING)}
                    <span className="text-sm">({MOCK_REVIEW_COUNT})</span>
                  </div>
                </div>

                {/* Course Title */}
                <p className="text-lg font-bold text-gray-800 mb-6 line-clamp-2 min-h-[56px]">
                  {course.name || "Web Design & Development Course for Beginners"}
                </p>
                
                {/* Footer Details (Author, Duration, Students) */}
                <div className="flex justify-between border-t border-gray-100 pt-3 text-sm text-gray-500">
                  {/* Author */}
                  <div className="flex items-center">
                    <FaUser className="w-3.5 h-3.5 mr-1 text-blue-400" />
                    {MOCK_AUTHOR}
                  </div>
                  {/* Duration */}
                  <div className="flex items-center">
                    <FaClock className="w-3.5 h-3.5 mr-1 text-blue-400" />
                    {MOCK_DURATION}
                  </div>
                  {/* Students */}
                  <div className="flex items-center">
                    <FaUsers className="w-3.5 h-3.5 mr-1 text-blue-400" />
                    {MOCK_STUDENTS}
                  </div>
                </div>
              </div>
            </article>
          ))
          }

          {allCourses.length === 0 && (
            <p className="text-center col-span-full text-lg text-gray-600 mt-10">
              No courses are currently available.
            </p>
          )}
        </div>
      </section>

      {/* Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div
            className="rounded-xl shadow-2xl bg-white max-w-lg w-full p-8 relative border-t-8 border-blue-500"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 text-gray-900 hover:text-blue-500 text-3xl transition"
              onClick={closeModal}
              aria-label="Close modal"
            >
              <FaTimes />
            </button>

            <h3 className="text-3xl font-bold text-gray-900 mb-3 border-b border-gray-200 pb-2">
              {selectedProduct.name}
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {selectedProduct.description}
            </p>
            <span className="text-blue-500 font-extrabold text-2xl block pt-2">
              Course Fee: ৳ {selectedProduct.price}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}