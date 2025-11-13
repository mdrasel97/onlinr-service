import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import useAxiosSecure from "../../CustomHooks/useAxios";
import LoadingSpinner from "../../Shared/LoadingSpinner";
import { FaSearch, FaArrowLeft, FaArrowRight, FaTimes } from "react-icons/fa"; // Added new icons

export default function CourseList() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const axiosSecure = useAxiosSecure();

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
      // Themed Error Message
      <div className="flex justify-center items-center h-screen bg-white text-gray-900">
        An error has occurred: {error.message}
      </div>
    );

  const openModal = (product) => setSelectedProduct(product);
  const closeModal = () => setSelectedProduct(null);

  const filteredProducts = allCourses.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    // Component Container: BG: bg-white
    <div className="min-h-screen max-w-7xl mx-auto rounded-b-2xl bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        {/* Search Form */}
        <div
          onSubmit={(e) => e.preventDefault()}
          className="flex justify-center mb-12"
        >
          <div className="relative w-full sm:w-2/3 lg:w-1/2">
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              // Input Styling: Dark gray border, shadow, placeholder text-gray-600
              className="w-full px-6 py-3 border border-gray-300 shadow-md rounded-full text-gray-900 placeholder-gray-600 focus:ring-4 focus:ring-indigo-300 focus:outline-none transition"
            />
            {/* Search Icon: Secondary Accent Amber */}
            <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-amber-500 text-lg" />
          </div>
        </div>

        <h2 className="text-4xl font-extrabold text-gray-900 mb-12 text-center">
          Available <span className="text-indigo-600">Courses</span>
        </h2>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {paginatedProducts.length > 0 ? (
            paginatedProducts.map((course, index) => (
              <article
                key={index}
                // Card: bg-white, Shadow-2xl on hover, subtle Cyan border on hover
                className="bg-white p-6 rounded-2xl shadow-lg 
                           transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-1 border border-transparent hover:border-indigo-400"
              >
                {course.image && (
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-full h-48 object-cover rounded-xl mb-4 shadow-inner"
                  />
                )}

                <div className="p-1">
                  {/* Text: Dark Gray (text-gray-900) */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 line-clamp-1">
                    {course.name}
                  </h3>
                  {/* Text: Dark Gray (text-gray-600) */}
                  <p className="text-gray-600 mb-4 line-clamp-2 min-h-[40px]">
                    {course.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => openModal(course)}
                      // Button: Primary Accent Cyan (bg-indigo-600), Hover: bg-indigo-700
                      className="text-white bg-indigo-600 px-6 py-2 rounded-full font-semibold shadow-md
                                 hover:bg-indigo-700 transition duration-300 focus:ring-4 focus:ring-indigo-300"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            // Text: Dark Gray (text-gray-600)
            <p className="text-center col-span-full text-lg text-gray-600 mt-10">
              No courses found matching "{searchTerm}". Please try a different
              search term.
            </p>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-12 space-x-3">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              // Button Styling: Cyan Primary, Shadow
              className="px-4 py-2 text-white font-semibold bg-indigo-600 rounded-lg shadow-md flex items-center 
                         disabled:opacity-40 disabled:cursor-not-allowed transition hover:bg-indigo-700"
            >
              <FaArrowLeft className="mr-2" />
              Prev
            </button>
            {/* Page Number: Text-gray-900, Secondary Accent Amber for numbers */}
            <span className="text-gray-900 font-medium">
              Page{" "}
              <span className="text-amber-500 font-bold">{currentPage}</span> of{" "}
              <span className="text-amber-500 font-bold">{totalPages}</span>
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              // Button Styling: Cyan Primary, Shadow
              className="px-4 py-2 text-white font-semibold bg-indigo-600 rounded-lg shadow-md flex items-center 
                         disabled:opacity-40 disabled:cursor-not-allowed transition hover:bg-indigo-700"
            >
              Next
              <FaArrowRight className="ml-2" />
            </button>
          </div>
        )}
      </section>

      {/* Modal */}
      {selectedProduct && (
        // Modal Backdrop: bg-gray-900 opacity-70 (darker contrast)
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          {/* Modal Content: bg-white, Shadow-2xl, Border Cyan Accent */}
          <div
            className="rounded-xl shadow-2xl bg-white max-w-lg w-full p-8 relative border-t-8 border-indigo-600"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              // Close Button: Dark Text, Hover Amber
              className="absolute top-3 right-3 text-gray-900 hover:text-amber-500 text-3xl transition"
              onClick={closeModal}
              aria-label="Close modal"
            >
              <FaTimes />
            </button>

            {/* Modal Content Text: Dark Gray */}
            <h3 className="text-3xl font-bold text-gray-900 mb-3 border-b border-gray-200 pb-2">
              {selectedProduct.name}
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {selectedProduct.description}
            </p>
            {/* Price: Secondary Accent Amber */}
            <span className="text-amber-500 font-extrabold text-2xl block pt-2">
              Course Fee: ৳ {selectedProduct.price}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
