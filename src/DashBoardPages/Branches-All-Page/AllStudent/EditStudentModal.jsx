import React, { useState, useEffect } from "react";
import axios from "axios";

export default function EditStudentModal({
  isOpen,
  onClose,
  studentData,
  onSave,
}) {
  const [editedData, setEditedData] = useState(studentData || {});
  const [previewImage, setPreviewImage] = useState("");
  const [uploading, setUploading] = useState(false);

  // 🔹 ImgBB API key (replace with your working key)
  const IMGBB_API_KEY = "5175db627df59a16e4890e5f6958078a";

  // 🔹 ImgBB upload function
  const uploadImageToImgBB = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post(
        `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return res.data?.data?.url || null;
    } catch (err) {
      console.error("❌ ImgBB upload error:", err);
      return null;
    }
  };

  useEffect(() => {
    setEditedData(studentData || {});
    setPreviewImage(
      studentData?.picture || studentData?.photo || studentData?.imageUrl || ""
    );
  }, [studentData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onSave(editedData);
  };

  // ✅ Handle new image upload (with ImgBB)
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const uploadedUrl = await uploadImageToImgBB(file);
    setUploading(false);

    if (uploadedUrl) {
      setPreviewImage(uploadedUrl);
      setEditedData((prev) => ({ ...prev, picture: uploadedUrl }));
    } else {
      // Replaced alert() with console.error as per guidelines
      console.error("❌ Image upload failed. Please try again.");
    }
  };

  // Excluded fields
  const excludedKeys = [
    "_id",
    "branchId",
    "studentId",
    "studentRegistrationNumber",
    "studentRollNumber",
    "institute",
    "fullMark",
    "subjects",
    "academicRecords",
    "examinationMonth",
    "cgpa",
    "letterGrade",
    "practicalMark",
    "totalMarks",
    "vivaMarks",
    "writtenMarks",
    "publicationDate",
    "directorName",
  ];

  // Filter visible keys
  const displayKeys = Object.keys(editedData || {}).filter(
    (key) =>
      !excludedKeys.includes(key) &&
      key !== "photo" &&
      key !== "imageUrl" &&
      key !== "picture"
  );

  return (
    <div className="fixed inset-0 bg-gray-950 bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-white text-gray-900 rounded-lg shadow-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
        <h2 className="text-2xl font-bold text-indigo-600 mb-6 text-center">
          Edit Student Information
        </h2>

        {/* ✅ Student Image Section */}
        <div className="flex flex-col items-center mb-6">
          {previewImage ? (
            <img
              src={previewImage}
              alt="Student"
              className="w-32 h-32 object-cover rounded-full border-4 border-indigo-500 shadow-md mb-3"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 mb-3">
              No Image
            </div>
          )}

          {/* ✅ Upload new image */}
          <label className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition">
            {uploading ? "Uploading..." : "Change Image"}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>

        {/* ✅ Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayKeys.map((key) => (
            <div key={key}>
              <label
                htmlFor={key}
                className="block text-gray-700 capitalize text-sm mb-1"
              >
                {key.replace(/([A-Z])/g, " $1").trim()}
              </label>
              <input
                type="text"
                name={key}
                id={key}
                value={editedData[key] || ""}
                onChange={handleChange}
                className="w-full rounded-md bg-gray-50 text-gray-900 border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          ))}
        </div>

        {/* ✅ Buttons */}
        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
