// src/components/common/EnhancedNewsCard.jsx
import React, { useState } from 'react';
import { ExternalLink, Calendar, Tag, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import ContentFormatter from '../../utils/contentFormatter';
import ImageWithFallback from './ImageWithFallback';

const EnhancedNewsCard = ({ 
    article, 
    showCategory = true, 
    showDate = true, 
    className = "",
    size = "md" 
}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const { title, summary, link, category, imageUrl, createdAt, score } = article;

    // Format content for better display
    const displaySummary = ContentFormatter.extractSummary(summary, 150);
    const keyPoints = ContentFormatter.extractKeyPoints(summary, 3);
    const readingTime = ContentFormatter.estimateReadingTime(summary);
    const sourceDomain = ContentFormatter.extractDomain(link);
    const cleanUrl = ContentFormatter.cleanUrl(link);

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
            <div className="relative">
                <ImageWithFallback
                    src={imageUrl}
                    alt={title}
                    className={`w-full ${classes.image} object-cover rounded-t-lg`}
                    placeholder="tech"
                    fallbackImages={[
                        'https://via.placeholder.com/400x200/f8f9fa/6c757d?text=Tech+News',
                        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=200&fit=crop'
                    ]}
                />
                {/* Reading time overlay */}
                <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {readingTime}
                </div>
            </div>
            
            <div className={classes.container}>
                {/* Header with metadata */}
                {(showCategory || showDate) && (
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        <div className="flex items-center gap-2">
                            {showCategory && category && (
                                <span className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                    <Tag className="h-3 w-3 mr-1" />
                                    {category}
                                </span>
                            )}
                            <span className="text-gray-400">•</span>
                            <span className="text-gray-600">{sourceDomain}</span>
                        </div>
                        {showDate && createdAt && (
                            <span className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {new Date(createdAt).toLocaleDateString()}
                            </span>
                        )}
                    </div>
                )}

                {/* Title */}
                <h3 className={`${classes.title} text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer`}>
                    {title}
                </h3>

                {/* Summary */}
                <div className="mb-3">
                    <p className={`${classes.summary} text-gray-600 mb-2`}>
                        {displaySummary}
                    </p>
                    
                    {/* Key points (if available and expanded) */}
                    {keyPoints.length > 0 && isExpanded && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Takeaways:</h4>
                            <ul className="list-disc list-inside space-y-1">
                                {keyPoints.map((point, index) => (
                                    <li key={index} className="text-xs text-gray-600">
                                        {point.length > 100 ? point.substring(0, 100) + '...' : point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    
                    {/* Expand/Collapse button for long content */}
                    {(keyPoints.length > 0 || summary.length > 200) && (
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-xs font-medium mt-2"
                        >
                            {isExpanded ? (
                                <>
                                    Show Less <ChevronUp className="h-3 w-3" />
                                </>
                            ) : (
                                <>
                                    Show More <ChevronDown className="h-3 w-3" />
                                </>
                            )}
                        </button>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {score && (
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                Score: {score}
                            </span>
                        )}
                    </div>
                    
                    <a
                        href={cleanUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                    >
                        Read Full Article
                        <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default EnhancedNewsCard;
