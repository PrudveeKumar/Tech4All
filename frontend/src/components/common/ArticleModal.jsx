// src/components/common/ArticleModal.jsx
import React from 'react';
import { X, ExternalLink, Calendar, Tag, Clock } from 'lucide-react';
import ContentFormatter from '../../utils/contentFormatter';

const ArticleModal = ({ article, isOpen, onClose }) => {
    if (!isOpen || !article) return null;

    const { title, summary, link, category, imageUrl, createdAt, score } = article;
    const formattedContent = ContentFormatter.formatContent(summary);
    const keyPoints = ContentFormatter.extractKeyPoints(summary, 5);
    const readingTime = ContentFormatter.estimateReadingTime(summary);
    const sourceDomain = ContentFormatter.extractDomain(link);

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
                onClick={onClose}
            ></div>
            
            {/* Modal */}
            <div className="flex min-h-full items-center justify-center p-4">
                <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                {category && (
                                    <span className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                        <Tag className="h-3 w-3 mr-1" />
                                        {category}
                                    </span>
                                )}
                                <span>•</span>
                                <span>{sourceDomain}</span>
                                <span>•</span>
                                <span className="flex items-center">
                                    <Clock className="h-3 w-3 mr-1" />
                                    {readingTime}
                                </span>
                                {createdAt && (
                                    <>
                                        <span>•</span>
                                        <span className="flex items-center">
                                            <Calendar className="h-3 w-3 mr-1" />
                                            {new Date(createdAt).toLocaleDateString()}
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
                        {/* Featured Image */}
                        {imageUrl && (
                            <div className="w-full h-64 relative">
                                <img
                                    src={imageUrl}
                                    alt={title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.parentNode.style.display = 'none';
                                    }}
                                />
                            </div>
                        )}

                        <div className="p-6">
                            {/* Title */}
                            <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                                {title}
                            </h1>

                            {/* Key Points */}
                            {keyPoints.length > 0 && (
                                <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                                    <h3 className="text-lg font-semibold text-blue-900 mb-3">
                                        Key Takeaways
                                    </h3>
                                    <ul className="space-y-2">
                                        {keyPoints.map((point, index) => (
                                            <li key={index} className="flex items-start">
                                                <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                                                    {index + 1}
                                                </span>
                                                <span className="text-blue-800">
                                                    {point}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Article Content */}
                            <div className="prose prose-lg max-w-none">
                                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                                    {formattedContent}
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    {score && (
                                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                            Relevance Score: {score}
                                        </span>
                                    )}
                                </div>
                                <a
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                >
                                    Read Full Article
                                    <ExternalLink className="h-4 w-4 ml-2" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArticleModal;
