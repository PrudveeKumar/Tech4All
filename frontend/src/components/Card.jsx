// src/components/Card.jsx
import React from 'react';
import { Bookmark, Share2 } from 'lucide-react';
import Read_button from './Read_button';

const Card = ({ title, summary, link, category, onShare, onBookmark }) => {
    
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
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 p-6 flex flex-col justify-between">
            
            {/* Category Tag */}
            <div className="mb-3">
                <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${getCategoryColor()}`}>
                    {category}
                </span>
            </div>

            {/* Title & Summary */}
            <h2 className="text-lg font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-600 text-sm flex-1">{summary}</p>

            {/* Buttons */}
            <div className="mt-5 flex justify-between items-center">
                <Read_button item={{ link }} />
                <div className="flex gap-2">
                    <button
                        onClick={() => onShare && onShare(link)}
                        className="flex items-center justify-center gap-2 text-gray-600 bg-gray-100 p-2 rounded-xl hover:bg-gray-200 transition"
                        title="Share"
                    >
                        <Share2 size={16} />
                    </button>
                    <button
                        onClick={() => onBookmark && onBookmark({ title, link })}
                        className="flex items-center justify-center gap-2 text-gray-600 bg-gray-100 p-2 rounded-xl hover:bg-gray-200 transition"
                        title="Bookmark"
                    >
                        <Bookmark size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Card;
