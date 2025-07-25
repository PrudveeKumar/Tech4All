// src/components/Card.jsx
import React from 'react';
import { Bookmark,Share2 } from 'lucide-react';
const Card = ({ title, summary, link, category }) => {
    // Simple function to get a color based on category
    const getCategoryColor = () => {
        switch (category) {
            case 'AI Tool': return 'bg-blue-100 text-blue-800';
            case 'Internship': return 'bg-green-100 text-green-800';
            case 'Hackathon': return 'bg-purple-100 text-purple-800';
            case 'Course': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6 p-5 border border-gray-200">
            <div className="mb-3">
                <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${getCategoryColor()}`}>
                    {category}
                </span>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-600 mb-4">{summary}</p>
            <div className="flex justify-between items-center">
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
    );
};

export default Card;