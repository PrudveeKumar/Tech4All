// src/components/LatestNews.jsx
import React from 'react';
import { useLatestNews } from '../hooks/useNews';
import NewsCard from './common/NewsCard';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorDisplay from './common/ErrorDisplay';

const LatestNews = ({ limit = 4 }) => {
    const { news, loading, error, refetch } = useLatestNews(limit);

    if (loading) {
        return <LoadingSpinner message="Loading latest news..." />;
    }

    if (error) {
        return <ErrorDisplay error={error} onRetry={refetch} />;
    }

    return (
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
                        <NewsCard
                            key={article._id || article.link || index}
                            article={article}
                            size="md"
                            showCategory={true}
                            showDate={true}
                        />
                    ))}
                </div>
            )}
        </section>
    );
};

export default LatestNews;
