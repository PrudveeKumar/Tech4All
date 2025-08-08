import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { ArrowRight } from 'lucide-react';
import ImageWithFallback from './common/ImageWithFallback';
import BookmarkButton from './BookmarkButton';

const FeaturedAndMustRead = () => {
    // Constants for navbar height
    const NAVBAR_HEIGHT_PX = 64;
    const NAVBAR_HEIGHT_CSS = '64px'; // Used for CSS calc()

    // State for fetched articles
    const [featuredArticle, setFeaturedArticle] = useState(null);
    const [mustRead, setMustRead] = useState([]);
    const [loading, setLoading] = useState(true);

    // State to control sticky positioning
    // This will be true when both columns are at the navbar threshold AND the list is not yet scrolled to the end.
    const [isSticky, setIsSticky] = useState(false);

    // Refs to track elements for scroll calculations
    const sectionRef = useRef(null);             // Ref for the main section container
    const featuredColumnRef = useRef(null);      // Ref for the left column (featured article)
    const mustReadColumnRef = useRef(null);      // Ref for the right column (must read title + list)
    const scrollableListRef = useRef(null);      // Ref for the actual scrollable <ul> list

    // Effect to fetch data when the component mounts
    useEffect(() => {
        const fetchContent = async () => {
            try {
                setLoading(true);
                // Fetch enough items (e.g., 1 featured + ~11 must-read)
                const res = await axios.get('http://localhost:5000/api/content?limit=12');
                const data = res.data?.data || res.data || [];

                if (data.length > 0) {
                    setFeaturedArticle(data[0]); // First item is featured
                    setMustRead(data.slice(1));   // Rest are must-read
                } else {
                    // Handle case where no data is returned
                    setFeaturedArticle(null);
                    setMustRead([]);
                }
            } catch (err) {
                console.error('Error fetching content:', err);
                // Reset state on error to avoid showing stale data
                setFeaturedArticle(null);
                setMustRead([]);
            } finally {
                setLoading(false);
            }
        };
        fetchContent();
    }, []);

    // Effect to handle scroll logic for sticky behavior
    useEffect(() => {
        const scrollableList = scrollableListRef.current;
        const section = sectionRef.current;
        const featuredColumn = featuredColumnRef.current;
        const mustReadColumn = mustReadColumnRef.current;

        // Exit if any essential element refs are not yet available
        // This is important because refs are only populated after the initial render
        if (!scrollableList || !section || !featuredColumn || !mustReadColumn) {
            return;
        }

        const handleScroll = () => {
            // --- Part 1: Detect if the "Must Read" list is scrolled to its end ---
            const listScrollTop = scrollableList.scrollTop;
            const listScrollHeight = scrollableList.scrollHeight;
            const listClientHeight = scrollableList.clientHeight;
            // Check if the user has scrolled to the bottom of the list (with a small tolerance)
            const isMustReadListScrolledToEnd = listScrollTop + listClientHeight >= listScrollHeight - 5;

            // --- Part 2: Detect if the columns have reached the sticky threshold ---
            const featuredRect = featuredColumn.getBoundingClientRect();
            const mustReadRect = mustReadColumn.getBoundingClientRect();

            // Threshold: When the top of the element is at or above the navbar's position
            const featuredColumnReachedNavbar = featuredRect.top <= NAVBAR_HEIGHT_PX;
            const mustReadColumnReachedNavbar = mustReadRect.top <= NAVBAR_HEIGHT_PX;

            // Both columns must reach the threshold to potentially become sticky
            const columnsHaveReachedThreshold = featuredColumnReachedNavbar && mustReadColumnReachedNavbar;

            // --- Part 3: Check if the entire section is still visible in the viewport ---
            // This prevents sticking if the whole section has scrolled completely off-screen from the top.
            const sectionRect = section.getBoundingClientRect();
            // The section is considered "visible" if its bottom edge is still above the navbar position
            const isSectionVisible = sectionRect.bottom > NAVBAR_HEIGHT_PX;

            // --- Determine the new sticky state ---
            // The columns should be sticky IF:
            // 1. Both columns have reached the sticky threshold.
            // 2. The section is still visible (its bottom is above the navbar).
            // 3. AND the "Must Read" list has NOT been scrolled to its end.
            const newIsSticky = columnsHaveReachedThreshold && isSectionVisible && !isMustReadListScrolledToEnd;

            // Update the state only if the calculated sticky state has changed
            setIsSticky(newIsSticky);
        };

        // Add event listeners
        scrollableList.addEventListener('scroll', handleScroll);
        window.addEventListener('scroll', handleScroll);

        // Initial check in case the page loads already scrolled
        handleScroll();

        // Cleanup: Remove event listeners when the component unmounts
        return () => {
            scrollableList.removeEventListener('scroll', handleScroll);
            window.removeEventListener('scroll', handleScroll);
        };
        // Re-run effect if loading is done or data changes, as refs might be available then
        // The dependency array ensures the effect re-evaluates when these values change,
        // potentially making refs available or triggering the check again.
    }, [loading, featuredArticle, mustRead]); // Include data in deps to re-evaluate if data changes

    // --- Render Loading State ---
    if (loading) {
        return (
            <section className="bg-white max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-24 items-start">
                    {/* Placeholder for Featured Article Column */}
                    <div className="animate-pulse">
                        <div className="overflow-hidden rounded-lg shadow-md h-96 bg-gray-300"></div>
                        <div className="mt-6 h-8 bg-gray-300 rounded w-3/4"></div>
                        <div className="mt-4 space-y-2">
                            <div className="h-4 bg-gray-300 rounded w-full"></div>
                            <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                        </div>
                        <div className="mt-6 h-5 bg-red-300 rounded w-32"></div>
                    </div>
                    {/* Placeholder for Must Read Column */}
                    <div className="mt-12 lg:mt-0">
                        <div className="h-4 w-1/3 bg-gray-300 rounded mb-8"></div> {/* Title placeholder */}
                        <div className="space-y-6">
                            {[...Array(4)].map((_, i) => ( // Show 4 placeholder list items
                                <div key={i} className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <div className="h-5 bg-gray-300 rounded w-full"></div>
                                        <div className="mt-2 h-4 bg-gray-300 rounded w-3/4"></div>
                                    </div>
                                    {/* Bookmark placeholder */}
                                    <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // --- Render No Articles State ---
    // Show this if fetching completed but no articles were found
    if (!featuredArticle && mustRead.length === 0) {
        return (
            <section className="bg-white max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <p className="text-center text-gray-500">No articles available.</p>
            </section>
        );
    }

    // --- Render Content ---
    return (
        <section ref={sectionRef} className="bg-white max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-24 items-start">

                {/* Left Column: Featured Article */}
                <div
                    ref={featuredColumnRef} // Attach ref to the column
                    // Apply sticky class only when isSticky is true
                    className={`${isSticky ? 'lg:sticky' : ''} self-start transition-all duration-300`}
                    // Apply top offset only when sticky
                    style={isSticky ? { top: `${NAVBAR_HEIGHT_PX}px` } : {}}
                >
                    {/* Only render featured article if it exists */}
                    {featuredArticle && (
                        <>
                            <a href={featuredArticle.link} target="_blank" rel="noopener noreferrer" className="group block">
                                <div className="overflow-hidden rounded-lg shadow-md">
                                    <ImageWithFallback
                                        src={featuredArticle.imageUrl}
                                        alt={featuredArticle.title}
                                        className="w-full h-auto aspect-[16/10] object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                                        // placeholder="tech" // Add if ImageWithFallback supports it
                                    />
                                </div>
                                <h2 className="mt-6 text-3xl md:text-4xl font-bold text-black tracking-tight group-hover:underline decoration-2 underline-offset-4">
                                    {featuredArticle.title}
                                </h2>
                                <p className="mt-4 text-lg text-gray-600">{featuredArticle.summary}</p>
                                <div className="inline-flex items-center gap-2 mt-6 text-red-600 font-semibold">
                                    Read More
                                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                </div>
                            </a>
                        </>
                    )}
                </div>

                {/* Right Column: Must Read Section */}
                <div
                    ref={mustReadColumnRef} // Attach ref to the column
                    // Apply sticky class only when isSticky is true
                    className={`${isSticky ? 'lg:sticky' : ''} mt-12 lg:mt-0 flex flex-col transition-all duration-300`}
                    // Apply top offset only when sticky
                    style={isSticky ? { top: `${NAVBAR_HEIGHT_PX}px` } : {}}
                >
                    <h3 className="flex-shrink-0 text-sm font-bold text-gray-500 uppercase tracking-widest border-b-2 border-gray-200 pb-4 mb-8 bg-white z-10">
                        Must Read
                    </h3>

                    <ul
                        ref={scrollableListRef}
                        className={`space-y-6 flex-1 pr-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100`}
                        style={{
                            // Apply maxHeight and enable scrolling ONLY when sticky
                            maxHeight: isSticky ? `calc(100vh - ${NAVBAR_HEIGHT_CSS} - 8rem)` : 'auto',
                            overflowY: isSticky ? 'auto' : 'visible'
                        }}
                    >
                        {/* Map through the mustRead articles */}
                        {mustRead.map((news, index) => (
                            <li key={news._id || index} className="group flex justify-between items-start gap-4">
                                <a
                                    href={news.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 text-lg font-semibold text-black hover:underline decoration-black decoration-2 underline-offset-4 transition"
                                >
                                    {news.title}
                                </a>
                                {/* Conditionally render bookmark button if news item has an _id */}
                                {news._id && (
                                    <BookmarkButton
                                        item={news}
                                        itemType="news"
                                        userId="default-user" // TODO: Replace with actual logged-in user ID
                                        className="flex-shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"
                                    />
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default FeaturedAndMustRead;