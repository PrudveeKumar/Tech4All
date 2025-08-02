// services/imageService.js - Image processing and fallback service
const axios = require('axios');

class ImageService {
    constructor() {
        this.unsplashAccessKey = process.env.UNSPLASH_ACCESS_KEY;
        this.clearbitApiKey = process.env.CLEARBIT_API_KEY;
        this.brandfetchApiKey = process.env.BRANDFETCH_API_KEY;
    }

    /**
     * Get optimized image for news content
     */
    async getContentImage(article) {
        const imageData = {
            primary: { url: null, alt: article.title },
            fallbacks: [],
            generated: {
                unsplashQuery: this.getCategoryQuery(article.category),
                placeholderType: 'tech'
            }
        };

        // 1. Use RSS/API provided image if available
        if (article.imageUrl && await this.validateImageUrl(article.imageUrl)) {
            imageData.primary.url = article.imageUrl;
            
            // Try to get image dimensions
            try {
                const dimensions = await this.getImageDimensions(article.imageUrl);
                imageData.primary.width = dimensions.width;
                imageData.primary.height = dimensions.height;
            } catch (err) {
                console.log('Could not get image dimensions:', err.message);
            }
        }

        // 2. Add Unsplash fallback
        if (this.unsplashAccessKey) {
            try {
                const unsplashImage = await this.getUnsplashImage(
                    imageData.generated.unsplashQuery,
                    { width: 800, height: 400 }
                );
                if (unsplashImage) {
                    imageData.fallbacks.push({
                        url: unsplashImage.url,
                        source: 'unsplash',
                        alt: unsplashImage.description || `${article.category} related image`
                    });
                }
            } catch (err) {
                console.log('Unsplash fallback failed:', err.message);
            }
        }

        // 3. Add generic Unsplash fallback
        imageData.fallbacks.push({
            url: `https://source.unsplash.com/800x400/?${imageData.generated.unsplashQuery}`,
            source: 'unsplash',
            alt: `${article.category} stock image`
        });

        return imageData;
    }

    /**
     * Get company logo with multiple fallback strategies
     */
    async getCompanyLogo(companyName, website = null) {
        const logoData = {
            primary: { url: null, alt: `${companyName} logo` },
            fallbacks: [],
            generated: {
                backgroundColor: this.generateBrandColor(companyName),
                textColor: 'ffffff',
                style: 'initials'
            }
        };

        // 1. Try Clearbit (best quality, free)
        if (website) {
            try {
                const clearbitUrl = await this.getClearbitLogo(website);
                if (clearbitUrl) {
                    logoData.fallbacks.push({
                        url: clearbitUrl,
                        source: 'clearbit',
                        quality: 'high'
                    });
                }
            } catch (err) {
                console.log('Clearbit logo fetch failed:', err.message);
            }
        }

        // 2. Try Brandfetch (paid API, better coverage)
        if (this.brandfetchApiKey) {
            try {
                const brandfetchLogo = await this.getBrandfetchLogo(companyName);
                if (brandfetchLogo) {
                    logoData.fallbacks.push({
                        url: brandfetchLogo.url,
                        source: 'brandfetch',
                        quality: 'high'
                    });
                }
            } catch (err) {
                console.log('Brandfetch logo fetch failed:', err.message);
            }
        }

        // 3. Try Google Favicon (as backup)
        if (website) {
            try {
                const domain = new URL(website).hostname;
                const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
                
                if (await this.validateImageUrl(faviconUrl)) {
                    logoData.fallbacks.push({
                        url: faviconUrl,
                        source: 'google',
                        quality: 'low'
                    });
                }
            } catch (err) {
                console.log('Google favicon fetch failed:', err.message);
            }
        }

        return logoData;
    }

    /**
     * Get category-specific Unsplash query
     */
    getCategoryQuery(category) {
        const categoryQueries = {
            'AI & Machine Learning': 'artificial+intelligence+technology',
            'Blockchain & Crypto': 'blockchain+cryptocurrency+technology',
            'Cybersecurity': 'cybersecurity+technology+secure',
            'Startups & Funding': 'startup+business+technology',
            'Mobile Technology': 'mobile+smartphone+technology',
            'Web Development': 'web+development+coding+technology',
            'Data Science': 'data+science+analytics+technology',
            'Cloud Computing': 'cloud+computing+technology',
            'Internet of Things': 'iot+smart+devices+technology',
            'Gaming': 'gaming+esports+technology',
            'Social Media': 'social+media+technology',
            'E-commerce': 'ecommerce+online+shopping',
            'Fintech': 'fintech+finance+technology',
            'Healthtech': 'health+technology+medical',
            'Edtech': 'education+technology+learning'
        };

        return categoryQueries[category] || 'technology+innovation';
    }

    /**
     * Get image from Unsplash API
     */
    async getUnsplashImage(query, dimensions = { width: 800, height: 400 }) {
        if (!this.unsplashAccessKey) return null;

        try {
            const response = await axios.get('https://api.unsplash.com/search/photos', {
                headers: {
                    'Authorization': `Client-ID ${this.unsplashAccessKey}`
                },
                params: {
                    query: query.replace(/\+/g, ' '),
                    page: 1,
                    per_page: 1,
                    orientation: 'landscape'
                }
            });

            if (response.data.results && response.data.results.length > 0) {
                const photo = response.data.results[0];
                return {
                    url: `${photo.urls.raw}&w=${dimensions.width}&h=${dimensions.height}&fit=crop`,
                    description: photo.description || photo.alt_description,
                    photographer: photo.user.name,
                    photographerUrl: photo.user.links.html
                };
            }
        } catch (error) {
            console.log('Unsplash API error:', error.message);
        }

        return null;
    }

    /**
     * Get logo from Clearbit
     */
    async getClearbitLogo(website) {
        try {
            const domain = new URL(website).hostname;
            const logoUrl = `https://logo.clearbit.com/${domain}`;
            
            // Test if logo exists
            const response = await axios.head(logoUrl, { timeout: 5000 });
            if (response.status === 200) {
                return logoUrl;
            }
        } catch (error) {
            console.log('Clearbit logo not found:', error.message);
        }
        
        return null;
    }

    /**
     * Get logo from Brandfetch
     */
    async getBrandfetchLogo(companyName) {
        if (!this.brandfetchApiKey) return null;

        try {
            const response = await axios.get(`https://api.brandfetch.io/v2/search/${encodeURIComponent(companyName)}`, {
                headers: {
                    'Authorization': `Bearer ${this.brandfetchApiKey}`
                },
                timeout: 5000
            });

            if (response.data && response.data.logo) {
                return {
                    url: response.data.logo,
                    format: response.data.logoFormat || 'png'
                };
            }
        } catch (error) {
            console.log('Brandfetch API error:', error.message);
        }

        return null;
    }

    /**
     * Validate if image URL is accessible
     */
    async validateImageUrl(url) {
        try {
            const response = await axios.head(url, { 
                timeout: 5000,
                maxRedirects: 3
            });
            
            const contentType = response.headers['content-type'];
            return contentType && contentType.startsWith('image/');
        } catch (error) {
            return false;
        }
    }

    /**
     * Get image dimensions
     */
    async getImageDimensions(url) {
        try {
            const response = await axios.get(url, { 
                responseType: 'stream',
                timeout: 5000,
                headers: {
                    'Range': 'bytes=0-2048' // Just get first 2KB to read headers
                }
            });

            // This is a simplified version - in production you'd use
            // a proper image processing library like sharp or jimp
            return { width: null, height: null };
        } catch (error) {
            throw new Error('Could not get image dimensions');
        }
    }

    /**
     * Generate brand color from company name
     */
    generateBrandColor(companyName) {
        const colors = [
            '0066cc', '4285f4', 'ff6b35', '00d084', 'ff4444',
            '9c27b0', '795548', '607d8b', 'ff9800', '3f51b5'
        ];

        let hash = 0;
        for (let i = 0; i < companyName.length; i++) {
            hash = companyName.charCodeAt(i) + ((hash << 5) - hash);
        }

        return colors[Math.abs(hash) % colors.length];
    }

    /**
     * Generate company initials for logo
     */
    generateInitials(companyName) {
        return companyName
            .split(' ')
            .slice(0, 2)
            .map(word => word[0])
            .join('')
            .toUpperCase();
    }

    /**
     * Get generated logo URL
     */
    getGeneratedLogoUrl(companyName, options = {}) {
        const initials = this.generateInitials(companyName);
        const backgroundColor = options.backgroundColor || this.generateBrandColor(companyName);
        const textColor = options.textColor || 'ffffff';
        const size = options.size || 128;

        return `https://ui-avatars.com/api/?name=${initials}&background=${backgroundColor}&color=${textColor}&size=${size}&font-size=0.6&bold=true`;
    }

    /**
     * Process image for optimal loading
     */
    async optimizeImageUrl(url, options = {}) {
        const { width = 800, height = 400, quality = 80, format = 'webp' } = options;

        // Check if it's already optimized or from a CDN
        if (url.includes('cloudinary') || url.includes('imgix') || url.includes('unsplash')) {
            return url;
        }

        // For now, return original URL
        // In production, you'd integrate with Cloudinary, imgix, or similar
        return url;
    }
}

module.exports = new ImageService();
