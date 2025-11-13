import React from "react";
import useAxiosSecure from "../../CustomHooks/useAxios";
import { useQuery } from "@tanstack/react-query";
import ProfileCard from "./Components/ProfileCard";
import LoadingSpinner from "../../Shared/LoadingSpinner";
import { FaMapMarkerAlt } from "react-icons/fa"; // Added icon for visual appeal

const BranchesList = () => {
  const axiosSecure = useAxiosSecure();
  const {
    isPending,
    isError,
    data: allBranches,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["allBranches"],
    queryFn: async () => {
      const result = await axiosSecure.get("/allBranches");
      return result.data;
    },
  });

  if (isPending || isLoading) {
    return <LoadingSpinner />;
  }

  if (isError) {
    return (
      // Themed Error Message: Dark gray text on light background
      <div className="flex justify-center items-center h-screen bg-white text-gray-900">
        <span className="text-amber-500 font-bold mr-2">Error:</span>{" "}
        {error.message}
      </div>
    );
  }

  const acceptedBranches = allBranches.filter(
    (branch) => branch.status === "accepted"
  );

  return (
    // Container BG: bg-white (Light Mode BG)
    <div className="max-w-7xl mx-auto bg-white py-12 px-4 sm:px-6 lg:px-8">
      {/* Title Section */}
      <div className="flex flex-col items-center justify-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900 text-center">
          Our <span className="text-indigo-600">Authorized</span> Branches
        </h2>
        <p className="text-lg text-gray-600 mt-2">
          Explore our network of officially approved institute branches.
        </p>
      </div>

      {/* Branches Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
        {acceptedBranches.map((user, index) => (
          <div
            key={index}
            // Card Styling: bg-white (Light Mode Card), Shadow-lg, Cyan border on hover
            className=""
          >
            <ProfileCard user={user} />
          </div>
        ))}

        {/* Fallback for empty list (Themed) */}
        {acceptedBranches.length === 0 && (
          <div className="col-span-full text-center py-10">
            <p className="text-2xl font-semibold text-gray-600">
              No authorized branches are currently listed.
            </p>
            <p className="text-amber-500 mt-2">
              Please check back soon for updates.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BranchesList;
