import { useState, useEffect } from 'react';
import axios from 'axios';
import ImageWithFallback from './common/ImageWithFallback';
import BookmarkButton from './BookmarkButton';

const LatestNews = () => {
    const [newsData, setNewsData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                setLoading(true);
                const response = await axios.get('http://localhost:5000/api/content?limit=6');
                const allContent = response.data?.data || response.data || [];

                if (allContent.length > 1) {
                    setNewsData(allContent.slice(1, 5)); // Skip the featured article
                } else {
                    setNewsData([]);
                }
            } catch (err) {
                console.error('Error fetching news:', err);
                setNewsData([]);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

    if (loading) {
        return (
            <section className="bg-gray-50 py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Latest News</h2>
                        <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-600 sm:mt-4">
                           Stay updated with the latest headlines and stories.
                        </p>
                    </div>
                    <div className="mt-12 animate-pulse grid gap-8 md:grid-cols-2 lg:grid-cols-2">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                                <div className="h-48 w-full bg-gray-300"></div>
                                <div className="p-6">
                                    <div className="h-4 w-1/3 bg-gray-300 rounded"></div>
                                    <div className="h-6 w-full bg-gray-300 rounded mt-4"></div>
                                    <div className="h-4 w-5/6 bg-gray-300 rounded mt-3"></div>
                                    <div className="h-4 w-3/4 bg-gray-300 rounded mt-2"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (newsData.length === 0) {
        return (
            <section className="bg-gray-50 py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Latest News</h2>
                    <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-600">
                        No news articles available right now. Please check back later.
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-gray-50 py-16 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Latest News</h2>
                    <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-600 sm:mt-4">
                        Stay updated with the latest headlines and stories impacting the tech world.
                    </p>
                </div>

                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
                    {newsData.map((news) => (
                        <article key={news._id} className="group relative flex flex-col overflow-hidden rounded-lg bg-white border border-gray-200 transition-all duration-300 hover:shadow-lg">
                            <div className="relative overflow-hidden">
                                <ImageWithFallback
                                    src={news.imageUrl}
                                    alt={news.title}
                                    className="h-48 w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                                    placeholder="tech"
                                />
                                <div className="absolute top-4 right-4 z-10">
                                    <BookmarkButton
                                        item={news}
                                        itemType="news"
                                        userId="default-user" // TODO: Replace with actual logged-in user ID
                                        className="bg-black/50 backdrop-blur-sm"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-1 flex-col p-6">
                                <div className="flex-1">
                                    {news.category && (
                                        <p className="text-sm font-semibold text-red-600 uppercase tracking-wide">
                                            {news.category}
                                        </p>
                                    )}
                                    <a
                                        href={news.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-2 block"
                                    >
                                        <p className="text-xl font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                                            {news.title}
                                        </p>
                                        <p className="mt-3 text-base text-gray-600">
                                            {news.summary}
                                        </p>
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LatestNews;
