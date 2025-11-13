// BranchMessage.jsx
import React, { useState, useEffect } from "react";
import { Loader2, MessageCircle, ExternalLink } from "lucide-react";
import { FileDown, Bell } from "lucide-react";
import jsPDF from "jspdf";

const BranchMessageBoard = () => {
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSheets = async () => {
      try {
        const res = await fetch(
          "https://work-two-one.vercel.app/api/AdminMessageOMRSheet"
        );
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

  // 🔹 Function: extract URL from suggestion text
  const extractUrl = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = text?.match(urlRegex);
    return urls ? urls[0] : null;
  };
  const handleDownloadPDF = () => {
    const pdf = new jsPDF();
    const img = new Image();
    img.src = "/bteibd.jpg";

    img.onload = () => {
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      pdf.addImage(img, "JPEG", 0, 0, pageWidth, pageHeight);
      pdf.save("NoticeBoard.pdf");
    };
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-inter text-gray-900">
      <button
        onClick={handleDownloadPDF}
        // Button: Primary Cyan accent
        className="flex items-center gap-2 px-4 py-2 text-sm bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all"
      >
        <FileDown className="w-5 h-5 " />
        Student Admission Form
      </button>
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-indigo-600 tracking-wide flex items-center justify-center gap-3">
          <MessageCircle className="w-8 h-8 text-indigo-600" />
          Branch Message Board
        </h2>
        <p className="text-gray-600 mt-2 text-sm">
          View important messages or links shared by admin.
        </p>
      </div>

      {/* Loading / Empty / Data */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
          <p className="ml-3 text-gray-600">Loading messages...</p>
        </div>
      ) : sheets.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-600 text-lg">No messages available yet 📭</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sheets.map((sheet) => {
            const suggestion = sheet.suggestion || "No message provided.";
            const url = extractUrl(suggestion);

            return (
              <div
                key={sheet._id}
                // Card: White BG, light border, Cyan hover shadow
                className="bg-white border border-gray-300 p-6 rounded-2xl shadow-md hover:shadow-lg hover:shadow-indigo-600/30 transition-all duration-300 flex flex-col h-full"
              >
                <h3 className="text-xl font-semibold text-indigo-600 mb-3">
                  {sheet.name || "Unnamed Sender"}
                </h3>

                {/* Display message text/suggestion */}
                <p className="text-gray-900 mb-4 flex-grow">{suggestion}</p>

                {/* 🔹 If URL exists, show button */}
                {url && (
                  <button
                    onClick={() => window.open(url, "_blank")}
                    // Button: Primary Cyan accent
                    className="flex items-center justify-center gap-2 px-4 py-2 mt-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open Link
                  </button>
                )}

                <div className="mt-4 text-right text-sm text-gray-500">
                  {new Date(sheet.timestamp || Date.now()).toLocaleString()}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <div className="text-center mt-10 text-gray-500 text-sm">
        © {new Date().getFullYear()} Branch Admin System. All rights reserved.
      </div>
    </div>
  );
};

export default BranchMessageBoard;
