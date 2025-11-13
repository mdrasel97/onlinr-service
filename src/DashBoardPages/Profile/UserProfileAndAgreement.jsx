import React from "react";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiHome,
  FiMapPin,
  FiBook,
  FiClipboard,
} from "react-icons/fi";
import { MdOutlineApartment } from "react-icons/md";
import {
  FaCheckCircle,
  FaIdBadge,
  FaSpinner,
  FaUniversity,
} from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../../CustomHooks/useAuth";
import useAxiosSecure from "../../CustomHooks/useAxios";
import LoadingSpinner from "../../Shared/LoadingSpinner";

const containerVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
};

const backgroundMotionVariants = {
  animate: {
    backgroundColor: ["#f3f4f6", "#e5e7eb"],
    transition: {
      backgroundColor: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 30,
        ease: "linear",
      },
    },
  },
};

const UserProfileAndAgreement = () => {
  const axiosSecure = useAxiosSecure();
  const { user, role } = useAuth();
  const currentUserEmail = user?.email;

  const {
    isLoading,
    isError,
    data: instituteData,
    error,
  } = useQuery({
    queryKey: ["currentUserInfo", currentUserEmail],
    queryFn: async () => {
      try {
        const result = await axiosSecure.get(
          `/currentUserInfo?email=${currentUserEmail}`
        );
        return result.data && Object.keys(result.data).length > 0
          ? result.data
          : null;
      } catch (err) {
        if (err.response && err.response.status === 404) {
          return null;
        }
        throw err;
      }
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  const currentUser = user;

  if (isLoading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center bg-gray-100`}
      >
        <LoadingSpinner></LoadingSpinner>
        <p className="text-xl text-gray-700">Loading profile details...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center bg-gray-100 text-red-600 text-xl p-5 text-center`}
      >
        <p>Error loading data: {error?.message || "Unknown error"}</p>
        <p className="text-gray-500 mt-2">
          Please check your internet connection or try again later.
        </p>
      </div>
    );
  }
  console.log(instituteData);
  return (
    <motion.div
      variants={backgroundMotionVariants}
      animate="animate"
      className="min-h-screen flex items-center justify-center p-5 overflow-hidden relative bg-gray-100"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl w-full relative"
      >
        <div className="p-10 rounded-2xl bg-white border-gray-300 border shadow-xl">
          <motion.div variants={itemVariants}>
            <h1
              className="text-3xl font-extrabold text-center mb-10
                           text-indigo-600 tracking-wide drop-shadow-lg
                           md:text-5xl"
            >
              User Profile
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="text-center lg:col-span-1">
              <motion.div variants={itemVariants}>
                <img
                  src={instituteData.currentUserData.directorPhoto}
                  alt={currentUser.displayName}
                  className="w-48 h-56 rounded-2xl mx-auto mb-4 object-cover
                             border-4 border-indigo-600 shadow-lg shadow-indigo-600/50"
                />
                <p className="text-2xl font-bold text-gray-900 mb-1 flex items-center justify-center gap-2">
                  <FiUser className="text-indigo-600" />
                  {instituteData.currentUserData?.directorName}
                </p>

                {user && role && (
                  <p className="text-gray-600 mt-2 text-sm">
                    Role:{" "}
                    <span className="font-bold text-amber-500 uppercase">
                      {role}
                    </span>
                  </p>
                )}
              </motion.div>
            </div>

            <div className="lg:col-span-2">
              <div className="lg:hidden border-t border-gray-300 my-8"></div>
              <motion.div variants={itemVariants}>
                <h2 className="text-xl font-bold mb-5 text-amber-500 flex items-center gap-2 drop-shadow lg:text-2xl">
                  <FaUniversity className="text-amber-500" />
                  <span className="text-indigo-600"></span>
                  {instituteData.currentUserData?.instituteName}
                </h2>
              </motion.div>
              <motion.div variants={itemVariants}>
                <h2 className="text-xl font-bold mb-5 text-amber-500 flex items-center gap-2 drop-shadow lg:text-2xl">
                  <FaIdBadge className="text-amber-500" />
                  <span className="text-indigo-600"> ID:</span>
                  {instituteData.currentUserData?.branchId}
                </h2>
              </motion.div>
              <div className="space-y-6">
                <motion.div variants={itemVariants}>
                  <h3 className="text-2xl font-bold text-indigo-600 flex items-center gap-2">
                    <FiUser className="text-indigo-600" /> Personal Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 text-gray-700">
                    <p className="flex items-center gap-2">
                      <FiUser className="text-gray-500" />
                      <strong>Username:</strong>{" "}
                      {instituteData.currentUserData?.username}
                    </p>
                    <p className="flex items-center gap-2">
                      <FiMail className="text-gray-500" />
                      <strong>Email:</strong>{" "}
                      {instituteData.currentUserData?.email}
                    </p>
                    <p className="flex items-center gap-2">
                      <FiMail className="text-gray-500" />
                      <strong>Password:</strong>{" "}
                      {instituteData.currentUserData?.password}
                    </p>
                    <p className="flex items-center gap-2">
                      <FiPhone className="text-gray-500" />
                      <strong>Mobile:</strong>{" "}
                      {instituteData.currentUserData?.mobileNumber}
                    </p>
                    <p className="flex items-center gap-2">
                      <FiUser className="text-gray-500" />
                      <strong>Father's Name:</strong>{" "}
                      {instituteData.currentUserData?.fatherName}
                    </p>
                    <p className="flex items-center gap-2">
                      <FiUser className="text-gray-500" />
                      <strong>Mother's Name:</strong>{" "}
                      {instituteData.currentUserData?.motherName}
                    </p>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <h3 className="text-2xl font-bold text-indigo-600 flex items-center gap-2">
                    <FiMapPin className="text-indigo-600" /> Address Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 text-gray-700">
                    <p className="flex items-center gap-2">
                      <FiHome className="text-gray-500" />
                      <strong>Address:</strong>{" "}
                      {instituteData.currentUserData?.address}
                    </p>
                    <p className="flex items-center gap-2">
                      <FiBook className="text-gray-500" />
                      <strong>Post Office:</strong>{" "}
                      {instituteData.currentUserData?.postOffice}
                    </p>
                    <p className="flex items-center gap-2">
                      <MdOutlineApartment className="text-gray-500" />
                      <strong>Upazila:</strong>{" "}
                      {instituteData.currentUserData?.upazila}
                    </p>
                    <p className="flex items-center gap-2">
                      <FiMapPin className="text-gray-500" />
                      <strong>District:</strong>{" "}
                      {instituteData.currentUserData?.district}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default UserProfileAndAgreement;
