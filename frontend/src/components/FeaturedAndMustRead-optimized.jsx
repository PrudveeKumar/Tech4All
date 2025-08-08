// src/components/FeaturedAndMustRead-optimized.jsx
import React from 'react';
import { useFeaturedNews } from '../hooks/useNews';
import NewsCard from './common/NewsCard';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorDisplay from './common/ErrorDisplay';

const FeaturedAndMustRead = () => {
    const { featured, loading, error, refetch } = useFeaturedNews();

    if (loading) {
        return <LoadingSpinner message="Loading featured content..." />;
    }

    if (error) {
        return <ErrorDisplay error={error} onRetry={refetch} />;
    }

    if (!featured || featured.length === 0) {
        return (
            <section className="max-w-7xl mx-auto mt-4 md:mt-24 px-4">
                <div className="text-center py-12">
                    <p className="text-gray-500">No featured content available at the moment.</p>
                </div>
            </section>
        );
    }

    const featuredArticle = featured[0];
    const mustReadArticles = featured.slice(1, 5);

    return (
        <section className="max-w-7xl mx-auto mt-4 md:mt-24 px-4 md:flex md:space-x-8">
            {/* Featured Article (Left Side) */}
            <div className="md:w-1/2 mb-8 md:mb-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Article</h2>
                <NewsCard
                    article={featuredArticle}
                    size="lg"
                    showCategory={true}
                    showDate={true}
                    className="h-full"
                />
            </div>

            {/* Must Read Articles (Right Side) */}
            <div className="md:w-1/2">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Must Read</h2>
                <div className="space-y-4 bg-blue-950">
                    {mustReadArticles.length > 0 ? (
                        mustReadArticles.map((article, index) => (
                            <NewsCard
                                key={article._id || article.link || index}
                                article={article}
                                size="sm"
                                showCategory={true}
                                showDate={false}
                                className="flex-row"
                            />
                        ))
                    ) : (
                        <div className="space-y-4">
                            {[
                                "AI to Automate 40% of Jobs by 2030",
                                "Cybersecurity Breaches at All-Time High",
                                "Top 5 AI Tools You Should Use Today",
                                "Why Quantum Computing Matters Now"
                            ].map((title, index) => (
                                <div key={index} className="bg-blue-50 p-4 rounded-lg">
                                    <h3 className="font-semibold text-gray-700">{title}</h3>
                                    <p className="text-sm text-gray-500 mt-1">Placeholder article</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default FeaturedAndMustRead;
