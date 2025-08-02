// src/components/HomeFeed.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Card from './Card'; // Import the Card component

const HomeFeed = () => {
    // ... (useState and useEffect hooks remain the same) ...
    const [content, setContent] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/content');
                
                // Handle the new API response format
                if (response.data && response.data.success && response.data.data) {
                    setContent(response.data.data);
                } else {
                    // Fallback for old format or direct array
                    setContent(response.data || []);
                }
            } catch (error) {
                console.error("Error fetching content:", error);
                setContent([]);
            } finally {
                setLoading(false);
            }
        };
        fetchContent();
    }, []);

    if (loading) {
        return <div className="text-center mt-10 text-xl">🚀 Loading latest tech insights...</div>;
    }

    return (
        <div className="max-w-2xl mx-auto py-8 px-4">
            {content.map(item => (
                <Card
                    key={item._id}
                    title={item.title}
                    summary={item.summary}
                    link={item.link}
                    category={item.category}
                />
            ))}
        </div>
    );
};

export default HomeFeed;