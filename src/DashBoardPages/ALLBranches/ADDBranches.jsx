import React, { useEffect, useState } from "react";
import axios from "axios";

// 🔹 ImgBB API key (your working key)
const IMGBB_API_KEY = "5175db627df59a16e4890e5f6958078a";

// 🔹 ImgBB upload function
const uploadImageToImgBB = async (file) => {
  if (!file) return null;
  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await axios.post(
      `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    return res.data?.data?.url || null;
  } catch (err) {
    console.error("ImgBB upload error:", err);
    return null;
  }
};

export default function ADDBranches() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [files, setFiles] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      const res = await fetch("https://work-two-one.vercel.app/allBranches");
      const data = await res.json();
      setBranches(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this branch?")) return;
    try {
      await fetch(`https://work-two-one.vercel.app/allBranches/${id}`, {
        method: "DELETE",
      });
      fetchBranches();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (branch) => {
    setSelectedBranch({ ...branch });
    setShowModal(true);
    setFiles({});
  };

  const handleFileChange = (e, key) => {
    const file = e.target.files[0];
    setFiles((prev) => ({ ...prev, [key]: file }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSelectedBranch((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selectedBranch || !selectedBranch._id) {
      alert("Branch ID missing!");
      return;
    }

    try {
      // 🔹 Upload any changed images
      const updatedImages = {};
      const imageKeys = [
        "directorPhoto",
        "institutePhoto",
        "nationalIdPhoto",
        "signaturePhoto",
      ];
      for (const key of imageKeys) {
        if (files[key]) {
          // Upload new file
          const url = await uploadImageToImgBB(files[key]);
          updatedImages[key] = url || selectedBranch[key]; // fallback to old URL
        } else {
          // Keep old URL
          updatedImages[key] = selectedBranch[key];
        }
      }

      // 🔹 Prepare final update object
      const updateData = { ...selectedBranch, ...updatedImages };
      delete updateData._id; // remove _id before sending

      const res = await fetch(
        `https://work-two-one.vercel.app/allBranches/${selectedBranch._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updateData),
        }
      );

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Update failed:", res.status, errorText);
        alert(`Failed to update branch: ${errorText}`);
        return;
      }

      const data = await res.json();
      console.log("Update successful:", data);
      alert("Branch updated successfully!");
      setShowModal(false);
      setSelectedBranch(null);
      setFiles({});
      fetchBranches();
    } catch (err) {
      console.error("Update error:", err);
      alert("An error occurred during update. Check console for details.");
    }
  };

  const filteredBranches = branches.filter((branch) =>
    branch.branchId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <p className="text-gray-100">Loading...</p>;

  return (
    <div className="p-5 bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950 rounded-2xl min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-indigo-400">ALL Branches</h2>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by Branch ID..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-gray-900 text-gray-100 transition duration-200 placeholder-gray-400"
        />
      </div>

      {/* Branch Table */}
      <div className="overflow-x-auto rounded-2xl">
        <table className="table-auto w-full">
          <thead className="bg-indigo-600 text-gray-100">
            <tr>
              {[
                "branchId",
                "Action",
                "instituteName",
                "email",
                "password",
                "directorName",
                "fatherName",
                "motherName",
                "mobileNumber",
                "address",
                "postOffice",
                "upazila",
                "district",
                "username",
                "directorPhoto",
                "institutePhoto",
                "nationalIdPhoto",
                "signaturePhoto",
              ].map((col) => (
                <th key={col} className="p-2 text-left">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredBranches.map((b, idx) => (
              <tr
                key={b._id}
                className={idx % 2 === 0 ? "bg-gray-800" : "bg-gray-900"}
              >
                <td className="py-2 px-5 whitespace-nowrap text-indigo-400 font-bold">
                  {b.branchId}
                </td>
                <td className="p-2 flex space-x-2 whitespace-nowrap">
                  <button
                    onClick={() => handleEdit(b)}
                    className="bg-indigo-600 text-gray-100 px-3 py-1 rounded mt-3"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(b._id)}
                    className="bg-pink-500 text-gray-100 px-3 py-1 rounded mt-3"
                  >
                    Delete
                  </button>
                </td>
                <td className="p-2 whitespace-nowrap text-pink-400 px-5 font-bold">
                  {b.instituteName}
                </td>
                <td className="p-2 whitespace-nowrap text-green-400 px-5 font-bold">
                  {b.email}
                </td>
                <td className="p-2 whitespace-nowrap text-red-400 px-5 font-bold">
                  {b.password}
                </td>
                <td className="p-2 whitespace-nowrap">{b.directorName}</td>
                <td className="p-2 whitespace-nowrap">{b.fatherName}</td>
                <td className="p-2 whitespace-nowrap">{b.motherName}</td>
                <td className="p-2 whitespace-nowrap">{b.mobileNumber}</td>
                <td className="p-2 whitespace-nowrap">{b.address}</td>
                <td className="p-2 whitespace-nowrap">{b.postOffice}</td>
                <td className="p-2 whitespace-nowrap">{b.upazila}</td>
                <td className="p-2 whitespace-nowrap">{b.district}</td>
                <td className="p-2 whitespace-nowrap">{b.username}</td>
                <td className="p-2 whitespace-nowrap">
                  <img
                    src={b.directorPhoto}
                    alt="Director"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                </td>
                <td className="p-2 whitespace-nowrap">
                  <img
                    src={b.institutePhoto}
                    alt="Institute"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                </td>
                <td className="p-2 whitespace-nowrap">
                  <img
                    src={b.nationalIdPhoto}
                    alt="National ID"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                </td>
                <td className="p-2 whitespace-nowrap">
                  <img
                    src={b.signaturePhoto}
                    alt="Signature"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && selectedBranch && (
        <div className="fixed inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950 bg-opacity-80 backdrop-blur-sm flex justify-center items-center z-50 p-4 sm:p-6 lg:p-8">
          <div className="bg-gray-800 bg-opacity-80 backdrop-blur-sm p-6 sm:p-8 rounded-xl shadow-2xl border border-indigo-500 w-full max-w-xl">
            <h3 className="text-2xl font-extrabold mb-6 text-indigo-400 text-center tracking-wide">
              Update Branch
            </h3>
            <form
              onSubmit={handleUpdate}
              className="space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar pr-2"
            >
              {Object.keys(selectedBranch).map((key) => {
                if (key === "_id") return null;
                const labelText = key
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, (str) => str.toUpperCase())
                  .trim();

                if (
                  [
                    "directorPhoto",
                    "institutePhoto",
                    "nationalIdPhoto",
                    "signaturePhoto",
                  ].includes(key)
                ) {
                  return (
                    <div
                      key={key}
                      className="p-4 rounded-lg border border-gray-700 bg-gray-900/50"
                    >
                      <label className="text-gray-300 font-semibold mb-2 block">
                        {labelText}
                      </label>
                      <div className="flex items-center space-x-4">
                        <input
                          type="file"
                          onChange={(e) => handleFileChange(e, key)}
                          className="flex-grow file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-600 hover:file:bg-indigo-700 file:text-gray-100 text-gray-100"
                        />
                        {selectedBranch[key] && (
                          <img
                            src={selectedBranch[key]}
                            alt={labelText}
                            className="w-24 h-24 rounded-lg object-cover border-2 border-indigo-500 shadow-md transition duration-300 ease-in-out transform hover:scale-105"
                          />
                        )}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={key}>
                    <label className="text-gray-300 font-semibold mb-1 block">
                      {labelText}
                    </label>
                    <input
                      type="text"
                      name={key}
                      value={selectedBranch[key] || ""}
                      onChange={handleInputChange}
                      placeholder={`Enter ${labelText}`}
                      className="w-full p-3 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-gray-900 text-gray-100 transition duration-200"
                    />
                  </div>
                );
              })}

              <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-700">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setSelectedBranch(null);
                    setFiles({});
                  }}
                  className="bg-gray-700 text-gray-200 px-6 py-2 rounded-lg font-semibold transition duration-200 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 text-gray-100 px-6 py-2 rounded-lg font-semibold transition duration-200 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
