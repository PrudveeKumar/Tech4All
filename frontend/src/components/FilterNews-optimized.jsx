// src/components/FilterNews-optimized.jsx
import React, { useState, useEffect } from 'react';
import { useFilteredNews, useNewsCategories } from '../hooks/useNews';
import NewsCard from './common/NewsCard';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorDisplay from './common/ErrorDisplay';
import { Search, Filter, X } from 'lucide-react';

const FilterNews = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('score');
    const [currentPage, setCurrentPage] = useState(1);
    
    const { news, meta, loading, error, searchNews, loadAllNews } = useFilteredNews();
    const { categories } = useNewsCategories();

    // Load initial news
    useEffect(() => {
        loadAllNews({ page: 1, limit: 20, sortBy: 'score' });
    }, [loadAllNews]);

    // Handle search/filter changes
    const handleSearch = (newSearchTerm = searchTerm, newCategory = selectedCategory, newSortBy = sortBy, page = 1) => {
        const filters = {
            category: newCategory !== 'all' ? newCategory : undefined,
            sortBy: newSortBy,
            page,
            limit: 20
        };

        if (newSearchTerm.trim()) {
            searchNews(newSearchTerm, filters);
        } else {
            loadAllNews(filters);
        }
        setCurrentPage(page);
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedCategory('all');
        setSortBy('score');
        setCurrentPage(1);
        loadAllNews({ page: 1, limit: 20, sortBy: 'score' });
    };

    const handlePageChange = (newPage) => {
        handleSearch(searchTerm, selectedCategory, sortBy, newPage);
    };

    if (loading && currentPage === 1) {
        return <LoadingSpinner message="Loading news..." />;
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-20">
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Tech News Hub</h1>
                    <p className="text-gray-600">Discover, filter, and explore the latest in technology</p>
                </div>

                {/* Search and Filter Bar */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <div className="flex flex-col lg:flex-row gap-4">
                        {/* Search Input */}
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <input
                                type="text"
                                placeholder="Search news, topics, or keywords..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="flex items-center gap-2">
                            <Filter className="text-gray-400 h-5 w-5" />
                            <select
                                value={selectedCategory}
                                onChange={(e) => {
                                    setSelectedCategory(e.target.value);
                                    handleSearch(searchTerm, e.target.value, sortBy);
                                }}
                                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                            >
                                <option value="all">All Categories</option>
                                {categories.map((cat) => (
                                    <option key={cat.category} value={cat.category}>
                                        {cat.category} ({cat.count})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Sort Options */}
                        <select
                            value={sortBy}
                            onChange={(e) => {
                                setSortBy(e.target.value);
                                handleSearch(searchTerm, selectedCategory, e.target.value);
                            }}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                        >
                            <option value="score">By Relevance</option>
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                        </select>

                        {/* Search Button */}
                        <button
                            onClick={() => handleSearch()}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        >
                            Search
                        </button>

                        {/* Clear Filters */}
                        {(searchTerm || selectedCategory !== 'all' || sortBy !== 'score') && (
                            <button
                                onClick={clearFilters}
                                className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2"
                            >
                                <X className="h-4 w-4" />
                                Clear
                            </button>
                        )}
                    </div>
                </div>

                {/* Results Info */}
                <div className="flex items-center justify-between mb-6">
                    <div className="text-gray-600">
                        {meta.totalCount ? (
                            <>
                                Showing {((currentPage - 1) * 20) + 1}-{Math.min(currentPage * 20, meta.totalCount)} of {meta.totalCount} results
                                {searchTerm && <span className="font-medium"> for "{searchTerm}"</span>}
                            </>
                        ) : (
                            'No results found'
                        )}
                    </div>
                    {loading && (
                        <div className="flex items-center gap-2 text-blue-600">
                            <div className="animate-spin h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                            Loading...
                        </div>
                    )}
                </div>

                {/* Error Display */}
                {error && (
                    <ErrorDisplay 
                        error={error} 
                        onRetry={() => handleSearch(searchTerm, selectedCategory, sortBy, currentPage)} 
                    />
                )}

                {/* News Grid */}
                {!error && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                        {news.map((article, index) => (
                            <NewsCard
                                key={article._id || article.link || index}
                                article={article}
                                size="md"
                                showCategory={true}
                                showDate={true}
                            />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {meta.totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>
                        
                        <span className="px-4 py-2 text-gray-600">
                            Page {currentPage} of {meta.totalPages}
                        </span>
                        
                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === meta.totalPages}
                            className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                )}

                {/* No Results */}
                {!loading && !error && news.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-gray-400 mb-4">
                            <Search className="h-16 w-16 mx-auto" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No news found</h3>
                        <p className="text-gray-600">Try adjusting your search terms or filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FilterNews;
