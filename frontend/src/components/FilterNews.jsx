import React, { useState, useEffect } from "react";
import { Share2, Bookmark } from "lucide-react";
import axios from 'axios';
import Card from "./Card";
import TrendingNews from './TrendingNews';
const FilterNews = () => {
    const [items, setItems] = useState([]); // State to hold the data from the database
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState(""); // Added missing searchTerm state

    useEffect(() => {
        // Function to fetch data from your API
        const fetchData = async () => {
            try {
                // Replace with your actual API endpoint
                const response = await axios.get('http://localhost:5000/api/content');
                
                // Handle the new API response format
                if (response.data && response.data.success && response.data.data) {
                    setItems(response.data.data); // Get data from the data property
                } else {
                    // Fallback for old format
                    setItems(response.data || []);
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                setItems([]); // Set empty array on error
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []); // Empty array ensures this runs once on component mount

    // Filter items based on search term
    const filteredNews = items.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.summary && item.summary.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.category && item.category.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (loading) {
        return (
            <div className="p-20 min-h-screen bg-gray-100 flex items-center justify-center">
                <div>Loading...</div>
            </div>
        );
    }

    return (
        <div className="p-20 min-h-screen bg-gray-100">
            <div className="max-w-4xl mx-auto">
                <input
                    type="text"
                    placeholder="Search News..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full p-3 mb-6 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <TrendingNews />
                <h2>For you</h2>
                <div className="grid gap-6">
                    {filteredNews.length > 0 ? (
                        filteredNews.map(item => (
                            <Card
                                key={item._id}
                                title={item.title}
                                summary={item.summary}
                                category={item.category}
                                link={item.link}
                            />
                        ))
                    ) : (
                        <p className="text-gray-600">
                            {searchTerm ? `No news found for "${searchTerm}".` : "No news available."}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FilterNews;