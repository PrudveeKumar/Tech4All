import { useState, useEffect } from 'react';
import axios from 'axios';

const FeaturedAndMustRead = () => {
    const [featuredArticle, setFeaturedArticle] = useState(null);
    const [mustRead, setMustRead] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                setLoading(true);
                const response = await axios.get('http://localhost:5000/api/content');
                
                // Handle the new API response format
                let newsArray = [];
                if (response.data && response.data.success && response.data.data) {
                    newsArray = response.data.data;
                } else {
                    // Fallback for old format
                    newsArray = response.data || [];
                }
                
                if (newsArray.length > 0) {
                    setFeaturedArticle(newsArray[0]);
                    setMustRead(newsArray.slice(1, 5));
                }
            } catch (err) {
                console.error('Error fetching content:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchContent();
    }, []);

    const mustReadFallback = [
        { title: "AI to Automate 40% of Jobs by 2030", link: "#" },
        { title: "Cybersecurity Breaches at All-Time High", link: "#" },
        { title: "Top 5 AI Tools You Should Use Today", link: "#" },
        { title: "Why Quantum Computing Matters Now", link: "#" }
    ];

    return (
        <section className="max-w-7xl mx-auto mt-4 md:mt-24 px-4 md:flex md:space-x-8">
            {/* Featured Article (Left Side) */}
            <div className="md:w-1/2 mb-8 md:mb-0">
                <img
                    src="https://source.unsplash.com/featured/?technology"
                    alt="Featured"
                    className="w-full h-56 md:h-72 object-cover rounded-lg shadow-md"
                />
                <h2 className="text-lg md:text-2xl font-bold mt-4 mb-2 text-gray-900 dark:text-white">
                    The Future of AI: How It's Reshaping Our Lives
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                    AI is changing the world faster than ever. Learn how it’s impacting jobs, healthcare, and everyday life.
                </p>
            </div>

            {/* Must Read News (Right Side) */}
            <div className="md:w-1/2">
                <h3 className="text-lg md:text-xl font-semibold mb-4 text-gray-900 dark:text-black">
                    🗞️ Must Read / Know
                </h3>

                <ul className="space-y-3">
                    {(mustRead.length > 0 ? mustRead : mustReadFallback).map((news, index) => (
                        <li key={news._id || index} className="border-b pb-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition">
                            <a 
                                href={news.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-sm md:text-base text-blue-600 dark:text-blue-400 hover:underline"
                            >
                                {news.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default FeaturedAndMustRead;
