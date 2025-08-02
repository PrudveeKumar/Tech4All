// src/components/common/NewsImage.jsx
import React, { useState } from 'react';
import { ImageIcon, ExternalLink } from 'lucide-react';

const NewsImage = ({ 
    src, 
    alt, 
    className = "", 
    fallbackSrc = null,
    showPlaceholder = true,
    size = "md",
    onImageLoad = null,
    onImageError = null 
}) => {
    const [imageState, setImageState] = useState({
        loading: true,
        error: false,
        currentSrc: src
    });

    const sizeClasses = {
        sm: "h-20",
        md: "h-32",
        lg: "h-48",
        xl: "h-64",
        full: "h-full"
    };

    const handleImageLoad = () => {
        setImageState(prev => ({ ...prev, loading: false, error: false }));
        if (onImageLoad) onImageLoad();
    };

    const handleImageError = () => {
        setImageState(prev => {
            // Try fallback source if available and not already tried
            if (fallbackSrc && prev.currentSrc !== fallbackSrc) {
                return { ...prev, currentSrc: fallbackSrc };
            }
            // No fallback or fallback also failed
            return { ...prev, loading: false, error: true };
        });
        if (onImageError) onImageError();
    };

    // If no image source provided and placeholder is disabled
    if (!src && !showPlaceholder) {
        return null;
    }

    // If image failed and no placeholder wanted
    if (imageState.error && !showPlaceholder) {
        return null;
    }

    return (
        <div className={`relative overflow-hidden bg-gray-100 ${sizeClasses[size]} ${className}`}>
            {/* Loading state */}
            {imageState.loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200 animate-pulse">
                    <div className="w-8 h-8 bg-gray-300 rounded animate-pulse"></div>
                </div>
            )}

            {/* Image or error placeholder */}
            {imageState.error || !imageState.currentSrc ? (
                // Placeholder when image fails or no source
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                    <div className="text-center text-gray-400">
                        <ImageIcon className="h-8 w-8 mx-auto mb-2" />
                        <p className="text-xs">No Image</p>
                    </div>
                </div>
            ) : (
                // Actual image
                <img
                    src={imageState.currentSrc}
                    alt={alt || "News article image"}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                    loading="lazy"
                />
            )}

            {/* Optional overlay for additional info */}
            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-300"></div>
        </div>
    );
};

export default NewsImage;
