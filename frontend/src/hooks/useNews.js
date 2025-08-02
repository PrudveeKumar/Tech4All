// src/hooks/useNews.js
import { useState, useEffect, useCallback } from 'react';
import newsService from '../services/newsService';

const useNews = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleRequest = useCallback(async (requestFunction) => {
        setLoading(true);
        setError(null);
        try {
            const result = await requestFunction();
            return result;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        loading,
        error,
        handleRequest
    };
};

// Specialized hooks for different news types
export const useLatestNews = (limit = 4) => {
    const [news, setNews] = useState([]);
    const { loading, error, handleRequest } = useNews();

    const fetchLatestNews = useCallback(async () => {
        const result = await handleRequest(() => newsService.getLatestNews(limit));
        if (result) {
            setNews(result);
        }
    }, [limit, handleRequest]);

    useEffect(() => {
        fetchLatestNews();
    }, [fetchLatestNews]);

    return { news, loading, error, refetch: fetchLatestNews };
};

export const useFeaturedNews = () => {
    const [featured, setFeatured] = useState([]);
    const { loading, error, handleRequest } = useNews();

    const fetchFeaturedNews = useCallback(async () => {
        const result = await handleRequest(() => newsService.getFeaturedContent());
        if (result) {
            setFeatured(result);
        }
    }, [handleRequest]);

    useEffect(() => {
        fetchFeaturedNews();
    }, [fetchFeaturedNews]);

    return { featured, loading, error, refetch: fetchFeaturedNews };
};

export const useTrendingNews = () => {
    const [trending, setTrending] = useState([]);
    const { loading, error, handleRequest } = useNews();

    const fetchTrendingNews = useCallback(async () => {
        const result = await handleRequest(() => newsService.getTrendingNews());
        if (result) {
            setTrending(result);
        }
    }, [handleRequest]);

    useEffect(() => {
        fetchTrendingNews();
    }, [fetchTrendingNews]);

    return { trending, loading, error, refetch: fetchTrendingNews };
};

export const useNewsCategories = () => {
    const [categories, setCategories] = useState([]);
    const { loading, error, handleRequest } = useNews();

    const fetchCategories = useCallback(async () => {
        const result = await handleRequest(() => newsService.getCategories());
        if (result) {
            setCategories(result);
        }
    }, [handleRequest]);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    return { categories, loading, error, refetch: fetchCategories };
};

export const useFilteredNews = () => {
    const [news, setNews] = useState([]);
    const [meta, setMeta] = useState({});
    const { loading, error, handleRequest } = useNews();

    const searchNews = useCallback(async (searchTerm = '', filters = {}) => {
        const result = await handleRequest(() => 
            newsService.searchContent(searchTerm, filters)
        );
        if (result) {
            setNews(result.data);
            setMeta(result.meta);
        }
    }, [handleRequest]);

    const loadAllNews = useCallback(async (params = {}) => {
        const result = await handleRequest(() => newsService.getAllContent(params));
        if (result) {
            setNews(result.data);
            setMeta(result.meta);
        }
    }, [handleRequest]);

    return { 
        news, 
        meta, 
        loading, 
        error, 
        searchNews, 
        loadAllNews 
    };
};

export default useNews;
