// src/components/common/ImageWithFallback.jsx
import React, { useState, useEffect } from 'react';
import { ImageIcon, Wifi, WifiOff } from 'lucide-react';

const ImageWithFallback = ({ 
    src, 
    alt, 
    className = "",
    width,
    height,
    fallbackImages = [],
    placeholder = "default",
    onLoadSuccess = null,
    onLoadError = null,
    retryCount = 2
}) => {
    const [imageState, setImageState] = useState({
        loading: true,
        error: false,
        currentSrc: src,
        retries: 0,
        fallbackIndex: -1
    });

    // Reset state when src changes
    useEffect(() => {
        setImageState({
            loading: true,
            error: false,
            currentSrc: src,
            retries: 0,
            fallbackIndex: -1
        });
    }, [src]);

    const handleImageLoad = () => {
        setImageState(prev => ({ ...prev, loading: false, error: false }));
        if (onLoadSuccess) onLoadSuccess();
    };

    const handleImageError = () => {
        setImageState(prev => {
            const newState = { ...prev };
            
            // Try next fallback image
            if (prev.fallbackIndex < fallbackImages.length - 1) {
                newState.fallbackIndex = prev.fallbackIndex + 1;
                newState.currentSrc = fallbackImages[newState.fallbackIndex];
                return newState;
            }
            
            // Try retrying the original source
            if (prev.retries < retryCount) {
                newState.retries = prev.retries + 1;
                newState.currentSrc = src;
                return newState;
            }
            
            // All options exhausted
            newState.loading = false;
            newState.error = true;
            return newState;
        });
        
        if (onLoadError) onLoadError();
    };

    const getPlaceholder = () => {
        const baseClasses = `flex items-center justify-center ${className}`;
        const style = { width, height };

        switch (placeholder) {
            case "tech":
                return (
                    <div className={`${baseClasses} bg-gradient-to-br from-blue-100 to-indigo-200`} style={style}>
                        <div className="text-center text-blue-600">
                            <div className="mb-2">
                                <svg className="h-12 w-12 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <p className="text-xs font-medium">Tech News</p>
                        </div>
                    </div>
                );
            
            case "error":
                return (
                    <div className={`${baseClasses} bg-gradient-to-br from-red-100 to-pink-200`} style={style}>
                        <div className="text-center text-red-600">
                            <WifiOff className="h-8 w-8 mx-auto mb-2" />
                            <p className="text-xs">Image unavailable</p>
                        </div>
                    </div>
                );
            
            case "loading":
                return (
                    <div className={`${baseClasses} bg-gray-200 animate-pulse`} style={style}>
                        <div className="text-center text-gray-400">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-400 mx-auto mb-2"></div>
                            <p className="text-xs">Loading...</p>
                        </div>
                    </div>
                );
            
            case "none":
                return null;
            
            default: // "default"
                return (
                    <div className={`${baseClasses} bg-gradient-to-br from-gray-100 to-gray-200`} style={style}>
                        <div className="text-center text-gray-400">
                            <ImageIcon className="h-8 w-8 mx-auto mb-2" />
                            <p className="text-xs">No Image</p>
                        </div>
                    </div>
                );
        }
    };

    // Show loading placeholder
    if (imageState.loading) {
        return getPlaceholder();
    }

    // Show error placeholder
    if (imageState.error) {
        return getPlaceholder();
    }

    // Show actual image
    return (
        <img
            src={imageState.currentSrc}
            alt={alt || "Image"}
            className={className}
            width={width}
            height={height}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
        />
    );
};

export default ImageWithFallback;
