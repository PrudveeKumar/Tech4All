// src/components/common/NewsCard.jsx
import React from 'react';
import { ExternalLink, Calendar, Tag } from 'lucide-react';

const NewsCard = ({ 
    article, 
    showCategory = true, 
    showDate = true, 
    className = "",
    size = "md" 
}) => {
    const { title, summary, link, category, imageUrl, createdAt, score } = article;

    const sizeClasses = {
        sm: {
            container: "p-3",
            title: "text-sm font-semibold",
            summary: "text-xs",
            image: "h-20"
        },
        md: {
            container: "p-4",
            title: "text-lg font-semibold",
            summary: "text-sm",
            image: "h-32"
        },
        lg: {
            container: "p-6",
            title: "text-xl font-bold",
            summary: "text-base",
            image: "h-48"
        }
    };

    const classes = sizeClasses[size];

    return (
        <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 ${className}`}>
            {imageUrl && (
                <img
                    src={imageUrl}
                    alt={title}
                    className={`w-full ${classes.image} object-cover rounded-t-lg`}
                    onError={(e) => {
                        e.target.style.display = 'none';
                    }}
                />
            )}
            
            <div className={classes.container}>
                {/* Category and Date Header */}
                {(showCategory || showDate) && (
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        {showCategory && category && (
                            <span className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                <Tag className="h-3 w-3 mr-1" />
                                {category}
                            </span>
                        )}
                        {showDate && createdAt && (
                            <span className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {new Date(createdAt).toLocaleDateString()}
                            </span>
                        )}
                    </div>
                )}

                {/* Title */}
                <h3 className={`${classes.title} text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors`}>
                    {title}
                </h3>

                {/* Summary */}
                {summary && (
                    <p className={`${classes.summary} text-gray-600 mb-3 line-clamp-3`}>
                        {summary}
                    </p>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between">
                    {score && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                            Score: {score}
                        </span>
                    )}
                    
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                    >
                        Read More
                        <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
