import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Card from './Card'; // Reuse your existing Card component

const TrendingNews = () => {
    const [trendingItems, setTrendingItems] = useState([]);

    useEffect(() => {
        const fetchTrending = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/content/trending');
                if (response.data?.success && response.data.data) {
                    setTrendingItems(response.data.data);
                } else {
                    setTrendingItems(response.data || []);
                }
            } catch (error) {
                console.error("Error fetching trending news:", error);
                setTrendingItems([]);
            }
        };

        fetchTrending();
    }, []);

    if (trendingItems.length === 0) {
        return null;
    }

    return (
        <section className="px-4 py-8 bg-white text-gray-900 rounded-2xl shadow-lg mx-4 md:mx-8 lg:mx-16 mb-12 border border-gray-200">
            {/* Title */}
            <div className="flex items-center gap-2 mb-6">
                <span className="text-red-600 text-2xl">🔥</span>
                <h2 className="text-2xl font-semibold tracking-tight">
                    Trending Now
                </h2>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {trendingItems.slice(0, 3).map(item => (
                    <Card
                        key={item._id}
                        className="bg-white border border-gray-200 hover:border-red-500 transition rounded-xl p-4 shadow-sm hover:shadow-md"
                        titleClassName="text-lg font-semibold text-gray-900 hover:text-red-600 transition"
                        summaryClassName="text-sm text-gray-600 mt-2"
                        title={item.title}
                        summary={item.summary}
                        category={item.category}
                        link={item.link}
                    />
                ))}
            </div>
        </section>
    );
};

export default TrendingNews;
