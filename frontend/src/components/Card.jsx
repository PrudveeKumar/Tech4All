// src/components/Card.jsx
import React from 'react';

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
            <a 
                href={link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors duration-200"
            >
                Learn More &rarr;
            </a>
        </div>
    );
};

export default Card;