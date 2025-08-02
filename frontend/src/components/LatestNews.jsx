
import { useState, useEffect } from 'react';
import axios from 'axios';
import ImageWithFallback from './common/ImageWithFallback';
import BookmarkButton from './BookmarkButton';

const LatestNews = () => {
    const [newsData, setNewsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchNews = async () => {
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
                    // Take the latest 4 news items
                    const latestNews = newsArray.slice(0, 4).map(item => ({
                        id: item._id,
                        title: item.title,
                        link: item.link,
                        image: item.imageUrl,
                        category: item.category,
                        summary: item.summary,
                        createdAt: item.createdAt
                    }));
                    setNewsData(latestNews);
                } else {
                    setError('No news available');
                }
            } catch (err) {
                console.error('Error fetching news:', err);
                setError('Failed to load news');
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

    if (loading) {
        return (
            <section className="max-w-7xl mx-auto mt-12 px-4">
                <h3 className="text-lg md:text-2xl font-semibold mb-4 text-gray-900 dark:text-black">
                    🗞️ Latest Headlines
                </h3>
                <div className="animate-pulse space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center justify-between border-b pb-2">
                            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                            <div className="w-12 h-8 bg-gray-300 rounded"></div>
                        </div>
                    ))}
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="max-w-7xl mx-auto mt-12 px-4">
                <h3 className="text-lg md:text-2xl font-semibold mb-4 text-gray-900 dark:text-black">
                    🗞️ Latest Headlines
                </h3>
                <p className="text-red-600">{error}</p>
            </section>
        );
    }

    return (
        <section className="max-w-7xl mx-auto mt-12 px-4">
            <h3 className="text-lg md:text-2xl font-semibold mb-4 text-gray-900 dark:text-black">
                🗞️ Latest Headlines ({newsData.length})
            </h3>

            <ul className="space-y-3">
                {newsData.map((news) => (
                    <li key={news.id} className="flex items-center justify-between border-b pb-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition">
                        <div className="flex-1">
                            <a 
                                href={news.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-sm md:text-base text-blue-600 dark:text-blue-400 hover:underline block"
                            >
                                {news.title}
                            </a>
                            {news.category && (
                                <span className="text-xs text-gray-500 mt-1 inline-block">
                                    {news.category}
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-2 ml-3">
                            <BookmarkButton 
                                item={{
                                    _id: news.id,
                                    title: news.title,
                                    summary: news.summary,
                                    link: news.link,
                                    category: news.category,
                                    imageUrl: news.image
                                }}
                                itemType="news" 
                                userId="default-user"
                                size="small"
                            />
                            <ImageWithFallback
                                src={news.image} 
                                alt={news.title} 
                                className="w-12 h-8 object-cover hidden md:block rounded-sm"
                                placeholder="tech"
                                fallbackImages={[
                                    `https://ui-avatars.com/api/?name=${encodeURIComponent(news.title.split(' ')[0])}&background=0066cc&color=ffffff&size=60x40`
                                ]}
                            />
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default LatestNews;
