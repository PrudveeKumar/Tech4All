import React, { useState } from "react";
import { Share2, Bookmark } from "lucide-react";
const dummyNews = [
  {
    id: 1,
    title: "AI Revolutionizes Healthcare",
    description: "Artificial Intelligence is being used in early diagnosis and personalized treatment.",
  },
  {
    id: 2,
    title: "Tech Giants Lay Off Thousands",
    description: "Mass layoffs in major tech companies due to economic downturn.",
  },
  {
    id: 3,
    title: "New JavaScript Framework Released",
    description: "A new framework is taking the dev community by storm with improved performance.",
  },
];

const FilterNews = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNews = dummyNews.filter((news) =>
    news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    news.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-20 min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto">
        <input
          type="text"
          placeholder="Search News..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 mb-6 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="grid gap-6">
          {filteredNews.length > 0 ? (
            filteredNews.map((news) => (
              <div key={news.id} className="p-5 bg-white rounded-xl shadow hover:shadow-md transition">
                <h2 className="text-xl font-semibold text-blue-800 mb-2">{news.title}</h2>
                <p className="text-gray-600 mb-3">{news.description}</p>
                <div className="flex gap-2">
                  <button className="text-sm text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
                    Read More
                  </button>
                  <button className="flex gap-2 text-sm text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
                    <Share2 size={16} />
                </button>
                <button className="flex gap-2 text-sm text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
                  <Bookmark size={16} />
                </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No news found for "{searchTerm}".</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterNews;
