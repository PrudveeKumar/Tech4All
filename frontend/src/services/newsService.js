// src/services/newsService.js
import axios from 'axios';

// Environment-friendly API URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

class NewsService {
    constructor() {
        this.api = axios.create({
            baseURL: `${API_BASE_URL}/api/content`,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json',
            }
        });

        // Add response interceptor for consistent error handling
        this.api.interceptors.response.use(
            (response) => response,
            (error) => {
                console.error('API Error:', error);
                return Promise.reject(error);
            }
        );
    }

    // Standardized response handler
    _handleResponse(response) {
        if (response.data && response.data.success && response.data.data) {
            return response.data.data;
        }
        return response.data || [];
    }

    // Get all content with filters
    async getAllContent(params = {}) {
        try {
            const response = await this.api.get('/', { params });
            return {
                data: this._handleResponse(response),
                meta: {
                    totalCount: response.data.totalCount || 0,
                    currentPage: response.data.currentPage || 1,
                    totalPages: response.data.totalPages || 1
                }
            };
        } catch (error) {
            throw new Error(`Failed to fetch content: ${error.message}`);
        }
    }

    // Get featured content
    async getFeaturedContent() {
        try {
            const response = await this.api.get('/featured');
            return this._handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to fetch featured content: ${error.message}`);
        }
    }

    // Get trending news
    async getTrendingNews() {
        try {
            const response = await this.api.get('/trending');
            return this._handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to fetch trending news: ${error.message}`);
        }
    }

    // Get content by category
    async getContentByCategory(category, limit = 10) {
        try {
            const response = await this.api.get(`/category/${category}`, {
                params: { limit }
            });
            return this._handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to fetch ${category} content: ${error.message}`);
        }
    }

    // Get available categories
    async getCategories() {
        try {
            const response = await this.api.get('/categories');
            return this._handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to fetch categories: ${error.message}`);
        }
    }

    // Search content
    async searchContent(searchTerm, filters = {}) {
        try {
            const params = {
                search: searchTerm,
                ...filters
            };
            const response = await this.api.get('/', { params });
            return {
                data: this._handleResponse(response),
                meta: {
                    totalCount: response.data.totalCount || 0,
                    currentPage: response.data.currentPage || 1,
                    totalPages: response.data.totalPages || 1
                }
            };
        } catch (error) {
            throw new Error(`Failed to search content: ${error.message}`);
        }
    }

    // Get latest news (optimized for homepage)
    async getLatestNews(limit = 4) {
        try {
            const response = await this.api.get('/', {
                params: { limit, sortBy: 'newest' }
            });
            return this._handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to fetch latest news: ${error.message}`);
        }
    }
}

export default new NewsService();
