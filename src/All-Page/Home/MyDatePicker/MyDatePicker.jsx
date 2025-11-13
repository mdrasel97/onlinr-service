import React, { useState, useEffect, useMemo } from "react";

// --- Updated Placeholder Data ---
// In a real application, this data would come from an API call
const allSurahs = [
  { id: 1, name_arabic: "الفاتحة", name_bangla: "আল-ফাতিহা", verses: 7 },
  { id: 112, name_arabic: "الإخلاص", name_bangla: "আল-ইখলাস", verses: 4 },
  { id: 113, name_arabic: "الفلق", name_bangla: "আল-ফালাক", verses: 5 },
  { id: 114, name_arabic: "الناس", name_bangla: "আন-নাস", verses: 6 },
];

const getVerseData = (surahId) => {
  // Mock function to simulate fetching verse data
  switch (surahId) {
    case 1: // Al-Fatiha
      return [
        {
          arabic: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
          bangla: "পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে শুরু করছি।",
        },
        {
          arabic: "اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ",
          bangla: "সকল প্রশংসা জগতসমূহের প্রতিপালক আল্লাহর জন্য।",
        },
        {
          arabic: "الرَّحْمٰنِ الرَّحِيْمِ",
          bangla: "যিনি পরম করুণাময়, অসীম দয়ালু।",
        },
        {
          arabic: "مٰلِكِ يَوْمِ الدِّيْنِ",
          bangla: "যিনি বিচার দিনের মালিক।",
        },
        {
          arabic: "اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ",
          bangla: "আমরা কেবল তোমারই ইবাদত করি এবং কেবল তোমারই সাহায্য চাই।",
        },
        {
          arabic: "اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ",
          bangla: "আমাদেরকে সরল পথ দেখাও।",
        },
        {
          arabic: "صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّآلِّيْنَ",
          bangla: "তাদের পথ, যাদেরকে তুমি নিয়ামত দান করেছ। যাদের উপর তোমার ক্রোধ পড়েনি এবং যারা পথভ্রষ্টও নয়।",
        },
      ];
    case 112: // Al-Ikhlas
      return [
        {
          arabic: "قُلْ هُوَ اللّٰهُ اَحَدٌ",
          bangla: "বলুন, তিনিই আল্লাহ, এক ও অদ্বিতীয়।",
        },
        {
          arabic: "اَللّٰهُ الصَّمَدُ",
          bangla: "আল্লাহ কারো মুখাপেক্ষী নন।",
        },
        {
          arabic: "لَمْ يَلِدْ وَلَمْ يُوْلَدْ",
          bangla: "তিনি কাউকে জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি।",
        },
        {
          arabic: "وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ",
          bangla: "আর তাঁর সমকক্ষ কেউ নেই।",
        },
      ];
    case 113: // Al-Falaq
      return [
        {
          arabic: "قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِ",
          bangla: "বলুন, আমি আশ্রয় গ্রহণ করছি প্রভাতের পালনকর্তার।",
        },
        {
          arabic: "مِنْ شَرِّ مَا خَلَقَ",
          bangla: "তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে।",
        },
        {
          arabic: "وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَ",
          bangla: "অন্ধকার রাত্রির অনিষ্ট থেকে, যখন তা আচ্ছন্ন করে।",
        },
        {
          arabic: "وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِ",
          bangla: "এবং গাঁটে ফুঁকদানকারিণীদের অনিষ্ট থেকে।",
        },
        {
          arabic: "وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ",
          bangla: "এবং হিংসুকের অনিষ্ট থেকে, যখন সে হিংসা করে।",
        },
      ];
    case 114: // An-Nas
      return [
        {
          arabic: "قُلْ اَعُوْذُ بِرَبِّ النَّاسِ",
          bangla: "বলুন, আমি আশ্রয় গ্রহণ করছি মানুষের পালনকর্তার।",
        },
        {
          arabic: "مَلِكِ النَّاسِ",
          bangla: "মানুষের অধিপতির।",
        },
        {
          arabic: "اِلٰهِ النَّاسِ",
          bangla: "মানুষের উপাস্যের।",
        },
        {
          arabic: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
          bangla: "তার অনিষ্ট থেকে, যে কুমন্ত্রণা দেয় ও আত্মগোপন করে।",
        },
        {
          arabic: "اَلَّذِىْ يُوَسْوِسُ فِىْ صُدُوْرِ النَّاسِ",
          bangla: "যে মানুষের মনে কুমন্ত্রণা দেয়।",
        },
        {
          arabic: "مِنَ الْجِنَّةِ وَالنَّاسِ",
          bangla: "জ্বিন ও মানুষের মধ্য থেকে।",
        },
      ];
    default:
      return [];
  }
};

// --- Main Component ---
export default function QuranSurahViewer() {
  const [selectedSurahId, setSelectedSurahId] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentVerses, setCurrentVerses] = useState([]);

  // Simulate data fetching on Surah change
  useEffect(() => {
    // In a real app, you might show a loading spinner here
    setCurrentVerses(getVerseData(selectedSurahId));
  }, [selectedSurahId]);

  // Filter surahs based on search term
  const filteredSurahs = useMemo(() => {
    if (!searchTerm) return allSurahs;
    const term = searchTerm.toLowerCase();
    return allSurahs.filter(
      (surah) =>
        surah.name_bangla.toLowerCase().includes(term) ||
        surah.id.toString().includes(term)
    );
  }, [searchTerm]);

  const currentSurah = allSurahs.find((s) => s.id === selectedSurahId);

  return (
    // Outer BG: bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950
    <div className={` text-gray-100 py-5`}>
      <div className="max-w-7xl mx-auto px-4 space-y-8 bg-white pb-5 border border-gray-200 shadow-2xl">
        
        {/* Header: Pink/Indigo Title Block */}
        <header className="py-6 border-b-4 border-pink-500/50 relative text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-pink-400 tracking-wider">
            আল-কুরআনুল কারীম
          </h1>
          <p className="text-indigo-400 mt-2 text-lg font-medium">
            (The Noble Quran Viewer)
          </p>
        </header>
        
        {/* --- Content Grid: Selector (Left) and Viewer (Right) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 1. Surah Selector and Search Panel */}
          <div className="lg:col-span-1">
            {/* Frosted Glass Card: bg-gray-800 bg-opacity-80 backdrop-blur-sm */}
            <div className="p-6 rounded-xl bg-white bg-opacity-80 backdrop-blur-sm border border-gray-200 shadow-xl space-y-4 max-h-[70vh] lg:max-h-[80vh] overflow-y-auto custom-scrollbar">
              
             
              {/* List of Surahs */}
              <ul className="space-y-1 mt-4">
                {filteredSurahs.map((surah) => (
                  <li key={surah.id}>
                    <button
                      onClick={() => setSelectedSurahId(surah.id)}
                      // Active/Inactive styles
                      className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex justify-between items-center text-sm font-semibold ${
                        surah.id === selectedSurahId
                          // Active: bg-indigo-600, text-gray-100, shadow-md
                          ? "bg-indigo-600 text-gray-100 shadow-md ring-2 ring-pink-500"
                          // Inactive: hover:bg-gray-700
                          : "text-gray-800 hover:bg-indigo-400"
                      }`}
                    >
                      <span className="flex items-center space-x-2">
                        {/* ID text-pink-400 (from secondary accent color) */}
                        <span className="text-pink-400 font-extrabold w-6 text-center">{surah.id}</span>
                        <span>{surah.name_bangla}</span>
                      </span>
                      <span className="text-gray-400 font-light text-xs">
                        {surah.verses} আয়াত
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 2. Verse Viewer Panel */}
          <div className="lg:col-span-2">
            {/* Frosted Glass Card: bg-gray-800 bg-opacity-80 backdrop-blur-sm */}
            <div className="p-8 rounded-xl bg-indigo-700 bg-opacity-80 backdrop-blur-sm border border-pink-500 shadow-2xl space-y-6 max-h-[70vh] lg:max-h-[80vh] overflow-y-auto custom-scrollbar">
              
              <h2 className="text-center text-3xl font-extrabold text-pink-400 mb-6 border-b border-indigo-500 pb-3">
                {currentSurah?.name_bangla || 'সূরা'} ({currentSurah?.name_arabic})
              </h2>

              {/* Verse List */}
              <div className="space-y-8">
                {/* Note: Bismillah is generally only displayed for the first verse of Surah Fatiha 
                in this specific data structure, but is part of the first verse's text for Surah 1, 
                and omitted for others, which is correct for how it's handled here. */}
                {currentVerses.map((verse, index) => (
                  <div key={index} className="p-4 border-l-4 border-indigo-500 bg-gray-900/40 rounded-lg shadow-inner">
                    
                    {/* Arabic Text (Right-aligned, Large Font) */}
                    <p className="text-right text-3xl font-arabic font-extrabold text-gray-100 mb-3 leading-relaxed">
                      {verse.arabic} <sup className="text-pink-400 font-mono text-lg ml-2">[{index + 1}]</sup>
                    </p>

                    {/* Bangla Translation (Left-aligned, Indigo highlight) */}
                    <p className="text-left text-base text-gray-100 border-t border-gray-700 pt-3">
                      <strong className="text-indigo-400">অনুবাদ:</strong> {verse.bangla}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Note: You would likely need to include a custom font (like 'Amiri' or 'Scheherazade') for the 'font-arabic' class
// in your main CSS to ensure the Arabic text renders correctly and beautifully.