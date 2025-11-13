import React, { useState } from "react";
import { FaLock, FaUndo, FaSearch } from "react-icons/fa"; // Added FaSearch
import { motion } from "framer-motion";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../CustomHooks/useAxios";
import LoadingSpinner from "../../Shared/LoadingSpinner";
import Swal from "sweetalert2";

// --- Framer Motion Variants (Consistent with RequestedBranches) ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const AcceptedBranches = () => {
  // --- Custom Hooks ---
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // --- State for Search functionality ---
  const [searchTerm, setSearchTerm] = useState("");

  // --- Data Fetching: Get all branches ---
  const {
    isPending,
    isError,
    data: allBranches,
    error,
  } = useQuery({
    queryKey: ["allBranches", "accepted"],
    queryFn: async () => {
      const result = await axiosSecure.get("/allBranches");
      return result.data;
    },
  });

  // --- Mutation: Change Status to Pending (Unchanged) ---
  const pendingMutation = useMutation({
    mutationFn: async (email) => {
      const response = await axiosSecure.post(`/pendingBranch?email=${email}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allBranches"] });
      Swal.fire({
        title: "Status Changed!",
        text: "Branch status successfully reverted to pending.",
        icon: "info",
        background: "#1F2937",
        color: "#F3F4F6",
        confirmButtonColor: "#818CF8",
      });
    },
    onError: (err) => {
      Swal.fire({
        title: "Error!",
        text: `Failed to change status to pending. Error: ${err.message}`,
        icon: "error",
        background: "#1F2937",
        color: "#F3F4F6",
        confirmButtonColor: "#EC4899",
      });
    },
  });

  // --- Loading and Error States (Unchanged) ---
  if (isPending) {
    return <LoadingSpinner />;
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center p-8 bg-gray-900 min-h-screen-minus-header text-red-400">
        <FaLock className="text-4xl mr-3" />
        <p className="text-xl">
          Failed to load accepted branches: {error.message}
        </p>
      </div>
    );
  }

  // --- Filtering Logic ---
  const acceptedBranches = allBranches.filter(
    (branch) => branch.status === "accepted" // Note: Used "approved" to match the status from the previous context
  );

  const filteredBranches = acceptedBranches.filter((branch) =>
    branch.branchId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- Handler for Status Change (Unchanged) ---
  const handleRevertToPending = (email, instituteName) => {
    Swal.fire({
      title: "Revert Status?",
      text: `Are you sure you want to change the status of ${instituteName} back to pending?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#4F46E5",
      cancelButtonColor: "#EC4899",
      confirmButtonText: "Yes, Revert it!",
      background: "#1F2937",
      color: "#F3F4F6",
    }).then((result) => {
      if (result.isConfirmed) {
        pendingMutation.mutate(email);
      }
    });
  };

  return (
    // Applying the user's requested gradient background
    <div className="min-h-screen p-3 text-gray-100 bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-4xl font-extrabold text-center mb-10 text-pink-400 drop-shadow-lg">
            Approved Branches
          </h1>
        </motion.div>

        {/* --- Search Input Section --- */}
        <motion.div
          variants={itemVariants}
          className="max-w-xl mx-auto mb-8 relative"
        >
          <input
            type="text"
            placeholder="Search by Branch ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            // Applying dark theme styles consistent with the paper/card background
            className="w-full py-3 pl-12 pr-4 text-gray-200 bg-gray-800 border border-gray-700 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-gray-400 bg-opacity-80 backdrop-blur-sm"
          />
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </motion.div>
        {/* ----------------------------- */}

        {acceptedBranches.length === 0 ? (
          <motion.div
            variants={itemVariants}
            className="text-center text-gray-400 text-xl mt-20"
          >
            <p>No branches have been approved yet.</p>
          </motion.div>
        ) : filteredBranches.length === 0 ? (
          <motion.div
            variants={itemVariants}
            className="text-center text-gray-400 text-xl mt-20"
          >
            <p>No branch found with ID: **{searchTerm}**</p>
          </motion.div>
        ) : (
          <motion.div variants={itemVariants}>
            {/* Applying the user's requested paper/card styles */}
            <div className="overflow-x-auto bg-gray-800 rounded-lg shadow-xl backdrop-blur-sm bg-opacity-80">
              <table className="min-w-full divide-y divide-gray-700">
                <thead className="bg-gray-700">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                    >
                      Branch ID
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                    >
                      Institute Name
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                    >
                      Email
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                    >
                      District
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider"
                    >
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-gray-800 divide-y divide-gray-700">
                  {filteredBranches.map((branch) => (
                    <motion.tr
                      key={branch.email}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      className="hover:bg-gray-700 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-400">
                        {branch.branchId}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                        {branch.instituteName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {branch.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {branch.district}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                        <button
                          onClick={() =>
                            handleRevertToPending(
                              branch.email,
                              branch.instituteName
                            )
                          }
                          disabled={pendingMutation.isPending}
                          className="text-indigo-400 hover:text-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Revert to Pending"
                        >
                          <FaUndo className="inline-block text-xl" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            {pendingMutation.isPending && (
              <p className="text-center mt-4 text-indigo-400">
                Processing request...
              </p>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default AcceptedBranches;