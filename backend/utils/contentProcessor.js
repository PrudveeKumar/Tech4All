// backend/utils/contentProcessor.js
class ContentProcessor {
    
    // Clean and format content from RSS feeds
    static cleanContent(content) {
        if (!content) return '';
        
        return content
            // Remove HTML tags
            .replace(/<[^>]*>/g, '')
            // Decode HTML entities
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#x27;/g, "'")
            .replace(/&#x2F;/g, '/')
            // Remove extra whitespace
            .replace(/\s+/g, ' ')
            // Remove control characters
            .replace(/[\x00-\x1F\x7F]/g, '')
            .trim();
    }
    
    // Extract meaningful summary from content
    static extractSummary(content, maxLength = 300) {
        if (!content) return 'No summary available.';
        
        const cleaned = this.cleanContent(content);
        
        // If content is already short, return it
        if (cleaned.length <= maxLength) {
            return cleaned;
        }
        
        // Find first few sentences that fit within limit
        const sentences = cleaned.split(/[.!?]+/);
        let summary = '';
        
        for (const sentence of sentences) {
            const trimmed = sentence.trim();
            if (trimmed.length < 20) continue; // Skip very short fragments
            
            const potential = summary + (summary ? '. ' : '') + trimmed;
            if (potential.length <= maxLength) {
                summary = potential;
            } else {
                break;
            }
        }
        
        // If no good summary found, truncate at word boundary
        if (!summary) {
            summary = cleaned.substring(0, maxLength);
            const lastSpace = summary.lastIndexOf(' ');
            if (lastSpace > maxLength * 0.8) {
                summary = summary.substring(0, lastSpace);
            }
            summary += '...';
        } else if (summary.length < cleaned.length) {
            summary += '.';
        }
        
        return summary;
    }
    
    // Validate and clean title
    static cleanTitle(title) {
        if (!title) return 'Untitled Article';
        
        return title
            // Remove HTML tags
            .replace(/<[^>]*>/g, '')
            // Decode HTML entities
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#x27;/g, "'")
            .replace(/&#x2F;/g, '/')
            // Remove extra whitespace
            .replace(/\s+/g, ' ')
            .trim()
            // Limit length
            .substring(0, 200);
    }
    
    // Validate URL
    static validateUrl(url) {
        if (!url) return false;
        
        try {
            const urlObj = new URL(url);
            return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
        } catch {
            return false;
        }
    }
    
    // Extract key information from content
    static extractMetadata(content) {
        if (!content) return {};
        
        const cleaned = this.cleanContent(content);
        const wordCount = cleaned.split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / 200); // 200 words per minute
        
        // Extract potential key points (sentences with indicators)
        const sentences = cleaned.split(/[.!?]+/);
        const keyPoints = sentences.filter(sentence => {
            const trimmed = sentence.trim();
            return trimmed.length > 30 && 
                   trimmed.length < 150 &&
                   /\b(important|crucial|key|essential|critical|significant|note|remember)\b/i.test(trimmed);
        }).slice(0, 5);
        
        return {
            wordCount,
            readingTime,
            keyPoints: keyPoints.map(point => point.trim()),
            hasLongContent: cleaned.length > 500
        };
    }
    
    // Check content quality
    static assessContentQuality(title, summary, link) {
        let qualityScore = 0;
        
        // Title quality
        if (title && title.length > 10 && title.length < 200) {
            qualityScore += 25;
        }
        
        // Summary quality
        if (summary && summary.length > 50 && summary.length < 1000) {
            qualityScore += 35;
        }
        
        // URL quality
        if (this.validateUrl(link)) {
            qualityScore += 20;
        }
        
        // Content uniqueness (simple check for duplicated text)
        if (summary && !this.hasDuplicatedContent(summary)) {
            qualityScore += 20;
        }
        
        return qualityScore;
    }
    
    // Simple duplicate content detection
    static hasDuplicatedContent(content) {
        if (!content || content.length < 100) return false;
        
        // Check for repeated phrases (simple approach)
        const words = content.toLowerCase().split(/\s+/);
        const phrases = [];
        
        for (let i = 0; i < words.length - 4; i++) {
            const phrase = words.slice(i, i + 5).join(' ');
            if (phrases.includes(phrase)) {
                return true; // Found duplicate phrase
            }
            phrases.push(phrase);
        }
        
        return false;
    }
    
    // Process RSS item into clean content object
    static processRSSItem(item, category) {
        const cleanTitle = this.cleanTitle(item.title);
        const cleanSummary = this.extractSummary(
            item.contentSnippet || item.summary || item.content || ''
        );
        const validUrl = this.validateUrl(item.link);
        
        if (!validUrl || !cleanTitle) {
            return null; // Skip invalid items
        }
        
        const qualityScore = this.assessContentQuality(cleanTitle, cleanSummary, item.link);
        
        // Skip low-quality content
        if (qualityScore < 50) {
            return null;
        }
        
        const metadata = this.extractMetadata(cleanSummary);
        
        return {
            title: cleanTitle,
            summary: cleanSummary,
            link: item.link,
            category: category,
            imageUrl: item.enclosure?.url || item['media:content']?.$.url || null,
            metadata: metadata,
            qualityScore: qualityScore,
            pubDate: item.pubDate || item.isoDate || new Date()
        };
    }
}

module.exports = ContentProcessor;
