// ProfileCard.jsx
import React, { useState } from "react";

const ProfileCard = ({ user = {} }) => {
  const {
    instituteName = "No Institute",
    directorName = "No Director",
    email = "No Email",
    address = "No Address",
    branchId = "No BranchId",
    directorPhoto = null,
  } = user;

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    // Outer container for the card - now a more pronounced rectangular shape
    // Added explicit width/height constraints for a more consistent rectangular look
    <div className="rounded-lg bg-gradient-to-br from-gray-100 to-white p-0 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-103 transform max-w-sm mx-auto my-4 w-full md:w-[350px] overflow-hidden">
      {/* Top section with photo/initial and main names */}
      <div className="relative bg-gradient-to-r from-indigo-600 to-indigo-500 h-28 flex items-center justify-center">
        {/* Placeholder for a potential background graphic or subtle texture */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.05' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E\")",
          }}
        ></div>

        {directorPhoto ? (
          <img
            src={directorPhoto}
            alt={directorName}
            className="w-30 h-30 rounded-2xl object-cover border-4 border-white shadow-md absolute -bottom-12"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-indigo-700 flex items-center justify-center text-white text-4xl font-bold border-4 border-white shadow-md absolute -bottom-12">
            {directorName.charAt(0)}
          </div>
        )}
      </div>

      <div className="flex flex-col items-center text-center pt-16 pb-6 px-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          {directorName}
        </h2>
        <p className="text-indigo-700 text-lg font-semibold mb-4">
          {instituteName}
        </p>
      </div>

      {/* Main Details Section */}
      <div className="border-t border-gray-200 pt-4 px-6 pb-6 text-left">
        <div className="flex flex-col gap-2 mb-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 font-medium">Branch ID:</span>
            <span className="text-amber-600 font-bold">{branchId}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600 font-medium">Email:</span>
            <span className="text-gray-700 text-right overflow-hidden text-ellipsis whitespace-nowrap">
              {email}
            </span>
          </div>
          <div className="flex justify-between items-start">
            <span className="text-gray-600 font-medium">Address:</span>
            <span className="text-gray-700 text-right flex-1 ml-4">
              {address}
            </span>{" "}
            {/* Adjusted for multi-line address */}
          </div>
        </div>
      </div>

      <div className="pb-6 flex justify-center px-6">
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 shadow-md transform hover:scale-105"
        >
          View Details
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4">
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl max-w-lg w-full relative transform scale-95 animate-modal-in">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors duration-200 text-3xl font-light"
            >
              &times;
            </button>

            {directorPhoto && (
              <div className="flex justify-center mb-6">
                <img
                  src={directorPhoto}
                  alt={directorName}
                  className="w-28 h-28 rounded-full object-cover border-4 border-indigo-500 shadow-lg"
                />
              </div>
            )}

            <h3 className="text-3xl font-extrabold text-indigo-700 mb-5 border-b-2 border-gray-200 pb-3 text-center">
              {directorName}
            </h3>

            <div className="space-y-3 text-gray-700 text-lg">
              <p>
                <span className="font-semibold text-gray-900">Institute:</span>{" "}
                <span className="text-indigo-600">{instituteName}</span>
              </p>
              <p>
                <span className="font-semibold text-gray-900">Branch ID:</span>{" "}
                <span className="text-amber-600">{branchId}</span>
              </p>
              <p>
                <span className="font-semibold text-gray-900">Email:</span>{" "}
                {email}
              </p>
              <p>
                <span className="font-semibold text-gray-900">Address:</span>{" "}
                {address}
              </p>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg transform hover:scale-105"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileCard;
