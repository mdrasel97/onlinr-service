import React, { useState, useEffect } from "react";
import { Loader2, Trash2 } from "lucide-react";

const NoticeBoardPush = () => {
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);

  const apiKey = "";
  const API_BASE_URL = "https://work-two-one.vercel.app/api";
  const COLLECTION_NAME_ROUTE = "noticeboardyourpdf";

  // Fetch Logic
  useEffect(() => {
    const fetchSheets = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/${COLLECTION_NAME_ROUTE}`);
        const result = await res.json();
        if (result.success) {
          setSheets(result.data);
        } else {
          console.error("Failed to fetch:", result.error);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSheets();
  }, []);

  const CustomConfirm = (message) => {
    return new Promise((resolve) => {
      const modal = document.createElement("div");
      modal.className =
        "fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50";
      modal.innerHTML = `
            <div class="bg-gray-800 p-6 rounded-lg shadow-2xl w-80">
                <p class="text-white mb-6">${message}</p>
                <div class="flex justify-end space-x-4">
                    <button id="cancel-btn" class="px-4 py-2 text-sm font-semibold text-gray-300 bg-gray-700 hover:bg-gray-600 rounded-lg transition duration-300">Cancel</button>
                    <button id="confirm-btn" class="px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition duration-300">Delete</button>
                </div>
            </div>
        `;
      document.body.appendChild(modal);

      document.getElementById("confirm-btn").onclick = () => {
        modal.remove();
        resolve(true);
      };
      document.getElementById("cancel-btn").onclick = () => {
        modal.remove();
        resolve(false);
      };
    });
  };

  // Custom Alert implementation instead of window.alert
  const CustomAlert = (message, isSuccess = true) => {
    const alertDiv = document.createElement("div");
    alertDiv.className = `fixed top-5 right-5 p-4 rounded-lg shadow-xl text-white z-50 transition-transform transform ${
      isSuccess ? "bg-green-600" : "bg-red-600"
    }`;
    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);

    setTimeout(() => {
      alertDiv.classList.add("translate-x-full");
      alertDiv.addEventListener("transitionend", () => alertDiv.remove());
    }, 3000);
    alertDiv.classList.remove("translate-x-full");
  };

  const handleDelete = async (id) => {
    const confirmed = await CustomConfirm(
      "Are you sure you want to delete this suggestion?"
    );
    if (!confirmed) return;

    try {
      const res = await fetch(
        `${API_BASE_URL}/${COLLECTION_NAME_ROUTE}/${id}`,
        {
          method: "DELETE",
        }
      );
      const result = await res.json();
      if (result.success) {
        setSheets((prev) => prev.filter((sheet) => sheet._id !== id));

        CustomAlert("Suggestion deleted successfully!", true);
      } else {
        //  alert এর পরিবর্তে CustomAlert ব্যবহার করুন
        CustomAlert(
          `Failed to delete: ${result.error || "Unknown error"}`,
          false
        );
      }
    } catch (err) {
      console.error("Error deleting suggestion:", err);
      CustomAlert(
        "An error occurred while communicating with the server.",
        false
      );
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-8  text-gray-200 font-sans">
      <style jsx global>{`
        /* Load Inter font */
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
        body {
          font-family: "Inter", sans-serif;
          background-color: #1a202c; /* Tailwind's gray-900 for consistency */
        }
      `}</style>

      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-indigo-400 mb-2 tracking-tight">
          Notice Board Push
        </h2>
        <p className="text-gray-400 text-base sm:text-lg">
          প্রশাসকের কাছে প্রেরিত বার্তাগুলি দেখুন, সম্পাদনা করুন এবং নতুন নোটিশ
          যুক্ত করুন।
        </p>
      </div>

      {/* Loading / Empty / Data */}
      {loading ? (
        <div className="flex flex-col justify-center items-center h-64 gap-4 bg-gray-800/60 rounded-xl">
          <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
          <span className="text-gray-300 text-lg">Suggestion লোড হচ্ছে...</span>
        </div>
      ) : sheets.length === 0 ? (
        <div className="flex justify-center items-center h-64 bg-gray-800/60 rounded-xl">
          <p className="text-gray-400 text-xl">কোনো বার্তা জমা পড়েনি 📭</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {sheets.map((sheet) => (
            <div
              key={sheet._id}
              className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 p-6 rounded-xl shadow-xl hover:shadow-indigo-600/40 transition-all duration-300 flex flex-col h-full"
            >
              <h3 className=" text-indigo-400 mb-3 border-b border-gray-700 pb-2">
                {sheet.name || "অজানা ব্যবহারকারী"}
              </h3>

              <p className="text-gray-300 mb-4 flex-grow">
                <strong className="text-indigo-300">বার্তা:</strong>{" "}
                {sheet.suggestion || "কোনো বার্তা নেই"}
              </p>

              {/* <p className="text-gray-500 text-xs mb-4 mt-2"> */}
              {/* জমার তারিখ:{" "} */}
              {/* {new Date(sheet.timestamp || Date.now()).toLocaleString( */}
              {/* // "bn-BD", */}
              {/* // { */}
              {/* // year: "numeric", */}
              {/* // month: "long", */}
              {/* // day: "numeric", */}
              {/* // hour: "2-digit", */}
              {/* // minute: "2-digit", */}
              {/* // hour12: true, */}
              {/* // } */}
              {/* // )} */}
              {/* </p> */}

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(sheet._id)}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 active:bg-red-800 rounded-lg text-white font-semibold transition duration-300 mt-auto transform hover:scale-[1.02] shadow-md shadow-red-500/30"
              >
                <Trash2 className="w-4 h-4" />
                (Delete)
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NoticeBoardPush;
