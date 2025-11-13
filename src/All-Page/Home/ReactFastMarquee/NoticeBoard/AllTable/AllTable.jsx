import React, { useState, useEffect, useMemo } from "react";
import { Loader2, Download } from "lucide-react";

// --- Utility Functions ---
const extractUrl = (text) => {
  const match = text?.match(/https?:\/\/[^\s]+/);
  return match ? match[0] : null;
};

const cleanText = (text) => text?.replace(/https?:\/\/[^\s]+/g, "").trim();

const AllTable = () => {
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSheets = async () => {
      try {
        const res = await fetch("https://work-two-one.vercel.app/api/AllTable");
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const result = await res.json();

        if (result.success) {
          setSheets(result.data || []);
        } else {
          setError(result.error || "অজানা তথ্য সংগ্রহের ত্রুটি।");
        }
      } catch (err) {
        setError("ডেটা লোড করার সময় নেটওয়ার্ক সমস্যা হয়েছে।");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSheets();
  }, []);

  const processedSheets = useMemo(() => {
    const sortedSheets = [...sheets].sort((a, b) => {
      const timeA = new Date(a.timestamp || 0).getTime();
      const timeB = new Date(b.timestamp || 0).getTime();
      return timeB - timeA;
    });

    return sortedSheets
      .map((sheet) => {
        const rawText = sheet.suggestion || "";
        const url = extractUrl(rawText) || sheet.pdf_url;
        const title = cleanText(rawText) || "";

        if (!title && !url && !sheet.name) return null;

        return {
          _id: sheet._id,
          name: sheet.name?.trim() || "অজানা",
          title,
          url,
          publicationDate: new Date(sheet.timestamp || Date.now())
            .toLocaleDateString("en-CA", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
            })
            .replace(/-/g, "-"),
        };
      })
      .filter(Boolean);
  }, [sheets]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        <p className="ml-3 text-gray-600 font-medium">নোটিশ লোড হচ্ছে...</p>
      </div>
    );

  if (error)
    return (
      <div className="text-center p-10 bg-red-100 border border-red-400 text-red-700 rounded-lg mx-auto max-w-lg">
        <p className="font-bold mb-2">ত্রুটি: ডেটা লোড হয়নি।</p>
        <p>{error}</p>
        <p className="text-sm mt-2">
          অনুগ্রহ করে পরে আবার চেষ্টা করুন বা অ্যাডমিনের সাথে যোগাযোগ করুন।
        </p>
      </div>
    );

  return (
    <div className="bg-white min-h-screen p-4 sm:p-6 fs">
      {/* Header */}
      <div className="text-center mb-8 bg-indigo-50 p-4 border-b-2 border-indigo-200 rounded-md">
        <h2 className="text-2xl font-bold text-indigo-700">
          🏛️ শাখা বার্তা বোর্ড
        </h2>
        <p className="text-gray-500 text-sm">
          অ্যাডমিন কর্তৃক প্রদত্ত বার্তা, নাম ও ডাউনলোড লিংক এখানে দেখা যাবে।
        </p>
      </div>

      {/* Main Content */}
      {processedSheets.length === 0 ? (
        <div className="flex flex-col justify-center items-center h-64 text-gray-500 text-xl bg-white p-8 rounded-xl shadow-lg mx-auto max-w-6xl border">
          <span className="text-4xl mb-4">📭</span>
          <p>কোনো বার্তা বা নোটিশ পাওয়া যায়নি।</p>
        </div>
      ) : (
        <div className="max-w-full sm:max-w-6xl mx-auto">
          {/* Grid Table for large screens */}
          <div className="hidden sm:block shadow-2xl rounded-lg overflow-hidden border border-gray-300">
            <div className="grid grid-cols-[50px_1fr_120px_90px] bg-gray-200 text-gray-700 font-bold p-3 text-sm border-b border-gray-300 sticky top-0 z-10">
              <div className="text-center  font-bold">ক্রমিক</div>
              <div className="pl-2 text-center font-bold">শিরোনাম</div>
              <div className="text-center  font-bold">প্রকাশের তারিখ</div>
              <div className="text-center bg-red-600 text-white rounded-md font-bold p-1">
                ডাউনলোড
              </div>
            </div>

            <div className="max-h-[70vh] overflow-y-auto bg-white">
              {processedSheets.map((sheet, index) => (
                <div
                  key={sheet._id}
                  className="grid grid-cols-[50px_1fr_120px_90px] border-b border-gray-100 p-2 items-start hover:bg-white transition-all duration-200"
                >
                  <div className="text-center font-medium border-e-2 text-gray-800 text-sm py-1">
                    {index + 1}
                  </div>
                  <div className="text-left text-gray-700 text-sm py-1 pl-2">
                    <span className="font-semibold text-gray-900 block border-e-2">
                      {sheet.name}
                    </span>
                    {sheet.title && (
                      <span className="text-gray-600 text-xs block mt-0.5 whitespace-pre-wrap">
                        {sheet.title}
                      </span>
                    )}
                  </div>
                  <div className="text-center text-gray-600 text-xs py-1">
                    {sheet.publicationDate}
                  </div>
                  <div className="text-center py-1">
                    {sheet.url ? (
                      <button
                        onClick={() => window.open(sheet.url, "_blank")}
                        className="flex items-center justify-center w-full px-1 py-1 bg-red-600 text-white text-xs rounded-sm hover:bg-red-700 transition-all duration-200 mx-auto"
                        title="ডাউনলোড করুন"
                      >
                        <Download className="w-3 h-3 mr-1" />
                        <span className="font-semibold">PDF</span>
                      </button>
                    ) : (
                      <span className="text-gray-400 text-xs">নেই</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card View for small screens */}
          <div className="sm:hidden space-y-4">
            {processedSheets.map((sheet, index) => (
              <div
                key={sheet._id}
                className="border rounded-lg shadow p-3 bg-white hover:bg-white transition-all"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-gray-800">
                    {sheet.name}
                  </span>
                  <span className="text-gray-500 text-xs">
                    {sheet.publicationDate}
                  </span>
                </div>
                {sheet.title && (
                  <p className="text-gray-600 text-sm whitespace-pre-wrap mb-2">
                    {sheet.title}
                  </p>
                )}
                <div className="text-right">
                  {sheet.url ? (
                    <button
                      onClick={() => window.open(sheet.url, "_blank")}
                      className="flex items-center justify-center px-2 py-1 bg-red-600 text-white text-xs rounded-sm hover:bg-red-700 transition-all duration-200 mx-auto"
                      title="ডাউনলোড করুন"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      <span className="font-semibold">PDF</span>
                    </button>
                  ) : (
                    <span className="text-gray-400 text-xs">নেই</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllTable;
