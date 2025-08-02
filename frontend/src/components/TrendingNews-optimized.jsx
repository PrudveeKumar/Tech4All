// src/components/TrendingNews-optimized.jsx
import React from 'react';
import { useTrendingNews } from '../hooks/useNews';
import NewsCard from './common/NewsCard';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorDisplay from './common/ErrorDisplay';
import { TrendingUp } from 'lucide-react';

const TrendingNews = ({ limit = 6 }) => {
    const { trending, loading, error, refetch } = useTrendingNews();

    if (loading) {
        return <LoadingSpinner message="Loading trending news..." />;
    }

    if (error) {
        return <ErrorDisplay error={error} onRetry={refetch} />;
    }

    const displayTrending = trending.slice(0, limit);

    return (
        <section className="max-w-7xl mx-auto mt-16 px-4">
            <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-2 mb-4">
                    <TrendingUp className="h-8 w-8 text-red-500" />
                    <h2 className="text-3xl font-bold text-gray-900">
                        Trending Now
                    </h2>
                </div>
                <p className="text-gray-600">The hottest tech stories everyone's talking about</p>
            </div>
            
            {displayTrending.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500">No trending news available at the moment.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayTrending.map((article, index) => (
                        <div key={article._id || article.link || index} className="relative">
                            {/* Trending Badge for top 3 */}
                            {index < 3 && (
                                <div className="absolute top-2 left-2 z-10 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                                    #{index + 1} Trending
                                </div>
                            )}
                            <NewsCard
                                article={article}
                                size="md"
                                showCategory={true}
                                showDate={true}
                                className={index < 3 ? "ring-2 ring-red-200" : ""}
                            />
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

export default TrendingNews;
