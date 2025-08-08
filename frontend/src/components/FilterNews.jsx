import React, { useState, useEffect } from "react";
import { Search } from "lucide-react"; // Imported the Search icon
import axios from 'axios';
import Card from "./Card"; // Assuming Card is styled for a dark theme

const FilterNews = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/content');
                if (response.data && response.data.success && response.data.data) {
                    setItems(response.data.data);
                } else {
                    setItems(response.data || []);
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                setItems([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const filteredNews = items.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.summary && item.summary.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.category && item.category.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    // Modern Loading Spinner
    if (loading) {
        return (
            <div className="min-h-[calc(100vh-150px)] flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-slate-600 border-t-rose-500 border-solid rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        // Adjusted padding for better spacing with the Navbar
        <div className="py-12">
            <div className="max-w-4xl mx-auto">
                {/* Modern search input with icon */}
                <div className="relative mb-8">
    <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500"
        size={20}
    />
    <input
        type="text"
        placeholder="Search news..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-white border border-gray-300 text-gray-900 placeholder-gray-400 rounded-full py-3 pr-4 pl-12 
                   focus:outline-none focus:ring-1 focus:ring-red-400 focus:border-red-400 transition-all duration-300 shadow-sm"
    />
</div>

                
                {/* Styled heading */}
                <h2 className="text-3xl font-bold text-white mb-6 pb-2 border-b border-rose-900/50">
                    For You
                </h2>

                <div className="grid gap-6">
                    {filteredNews.length > 0 ? (
                        filteredNews.map(item => (
                            <Card
                                key={item._id}
                                // Pass all item data to Card for flexibility
                                {...item}
                            />
                        ))
                    ) : (
                        // Improved "No Results" message styled for the theme
                        <div className="text-center bg-black/20 border border-slate-800 rounded-lg p-10">
                            <h3 className="text-xl font-semibold text-white mb-2">
                                No Results Found
                            </h3>
                            <p className="text-slate-400">
                                {searchTerm 
                                    ? `We couldn't find any news matching "${searchTerm}". Try a different search.` 
                                    : "There is no news to display at the moment."}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FilterNews;