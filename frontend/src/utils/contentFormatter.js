// src/utils/contentFormatter.js
class ContentFormatter {
    
    // Extract and clean summary from long content
    static extractSummary(content, maxLength = 150) {
        if (!content) return 'No summary available.';
        
        // Remove extra whitespace and normalize
        const cleaned = content.replace(/\s+/g, ' ').trim();
        
        // Find first meaningful sentence or paragraph
        const sentences = cleaned.split(/[.!?]+/);
        let summary = '';
        
        for (const sentence of sentences) {
            const trimmed = sentence.trim();
            if (trimmed.length > 20) { // Skip very short fragments
                summary = trimmed;
                break;
            }
        }
        
        // Fallback to first part if no good sentence found
        if (!summary) {
            summary = cleaned.substring(0, maxLength);
        }
        
        // Truncate to max length
        if (summary.length > maxLength) {
            summary = summary.substring(0, maxLength).trim();
            // Try to end at word boundary
            const lastSpace = summary.lastIndexOf(' ');
            if (lastSpace > maxLength * 0.8) {
                summary = summary.substring(0, lastSpace);
            }
            summary += '...';
        }
        
        return summary;
    }
    
    // Format content for better readability
    static formatContent(content) {
        if (!content) return '';
        
        return content
            // Add line breaks after sentences
            .replace(/\. ([A-Z])/g, '.\n\n$1')
            // Add spacing after colons
            .replace(/: ([A-Z])/g, ':\n\n$1')
            // Format lists
            .replace(/(\d+\.\s)/g, '\n$1')
            // Clean up multiple spaces
            .replace(/\s+/g, ' ')
            // Clean up multiple line breaks
            .replace(/\n{3,}/g, '\n\n')
            .trim();
    }
    
    // Extract key points from content
    static extractKeyPoints(content, maxPoints = 3) {
        if (!content) return [];
        
        const points = [];
        
        // Look for numbered lists
        const numberedMatches = content.match(/\d+\.\s[^.]*\./g);
        if (numberedMatches) {
            points.push(...numberedMatches.slice(0, maxPoints));
        }
        
        // Look for bullet points or important sentences
        if (points.length < maxPoints) {
            const sentences = content.split(/[.!?]+/);
            const importantSentences = sentences.filter(sentence => {
                const trimmed = sentence.trim();
                return trimmed.length > 30 && 
                       trimmed.length < 100 &&
                       (trimmed.includes('important') || 
                        trimmed.includes('crucial') || 
                        trimmed.includes('key') ||
                        trimmed.includes('best practice'));
            });
            
            points.push(...importantSentences.slice(0, maxPoints - points.length));
        }
        
        return points.map(point => point.trim()).filter(Boolean);
    }
    
    // Estimate reading time
    static estimateReadingTime(content) {
        if (!content) return '1 min read';
        
        const wordsPerMinute = 200;
        const wordCount = content.split(/\s+/).length;
        const minutes = Math.ceil(wordCount / wordsPerMinute);
        
        return `${minutes} min read`;
    }
    
    // Clean and validate URLs
    static cleanUrl(url) {
        if (!url) return '#';
        
        try {
            const urlObj = new URL(url);
            return urlObj.href;
        } catch {
            return url.startsWith('http') ? url : `https://${url}`;
        }
    }
    
    // Extract domain from URL for source display
    static extractDomain(url) {
        if (!url) return 'Unknown Source';
        
        try {
            const urlObj = new URL(url);
            return urlObj.hostname.replace('www.', '');
        } catch {
            return 'Unknown Source';
        }
    }
}

export default ContentFormatter;
