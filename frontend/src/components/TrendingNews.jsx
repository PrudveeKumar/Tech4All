// src/components/TrendingNews.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Card from './Card'; // Reuse your existing Card component

const TrendingNews = () => {
    const [trendingItems, setTrendingItems] = useState([]);

    useEffect(() => {
        const fetchTrending = async () => {
            try {
                // Fetch from your new backend endpoint
                const response = await axios.get('http://localhost:5000/api/content/trending');
                
                // Handle the new API response format
                if (response.data && response.data.success && response.data.data) {
                    setTrendingItems(response.data.data);
                } else {
                    // Fallback for old format or direct array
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
        return null; // Don't render anything if there are no trending items
    }

    return (
        <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4 px-4">🔥 Trending Now</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
                {trendingItems.slice(0, 3).map(item => ( // Show the top 3 trending items
                    <Card
                        key={item._id}
                        title={item.title}
                        summary={item.summary}
                        category={item.category}
                        link={item.link}
                    />
                ))}
            </div>
        </div>
    );
};

export default TrendingNews;