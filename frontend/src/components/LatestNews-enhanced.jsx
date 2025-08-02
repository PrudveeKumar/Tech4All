// Example: Using EnhancedNewsCard in your components

// src/components/LatestNews-enhanced.jsx
import React, { useState } from 'react';
import { useLatestNews } from '../hooks/useNews';
import EnhancedNewsCard from './common/EnhancedNewsCard';
import ArticleModal from './common/ArticleModal';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorDisplay from './common/ErrorDisplay';

const LatestNewsEnhanced = ({ limit = 4 }) => {
    const { news, loading, error, refetch } = useLatestNews(limit);
    const [selectedArticle, setSelectedArticle] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleArticleClick = (article) => {
        setSelectedArticle(article);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedArticle(null);
    };

    if (loading) {
        return <LoadingSpinner message="Loading latest news..." />;
    }

    if (error) {
        return <ErrorDisplay error={error} onRetry={refetch} />;
    }

    return (
        <>
            <section className="max-w-7xl mx-auto mt-16 px-4">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        🗞️ Latest Headlines ({news.length})
                    </h2>
                    <p className="text-gray-600">Stay updated with the newest developments in technology</p>
                </div>
                
                {news.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500">No news available at the moment.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {news.map((article, index) => (
                            <div key={article._id || article.link || index}>
                                <EnhancedNewsCard
                                    article={article}
                                    size="md"
                                    showCategory={true}
                                    showDate={true}
                                    className="cursor-pointer transform hover:scale-105 transition-transform"
                                    onClick={() => handleArticleClick(article)}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Article Modal */}
            <ArticleModal
                article={selectedArticle}
                isOpen={isModalOpen}
                onClose={closeModal}
            />
        </>
    );
};

export default LatestNewsEnhanced;
