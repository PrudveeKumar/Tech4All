// components/BookmarkButton.jsx - Reusable bookmark button component
import React, { useState, useEffect } from 'react';
import './BookmarkButton.css';

const BookmarkButton = ({ 
    item, 
    itemType, 
    userId = 'default-user',
    className = '',
    showText = false,
    size = 'medium'
}) => {
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showCollectionModal, setShowCollectionModal] = useState(false);

    // Check if item is already bookmarked
    useEffect(() => {
        checkBookmarkStatus();
    }, [item, itemType, userId]);

    const checkBookmarkStatus = async () => {
        try {
            const response = await fetch('/api/bookmarks', {
                headers: {
                    'x-user-id': userId
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                const bookmarked = data.data.bookmarks.some(
                    bookmark => bookmark.itemId === item._id && bookmark.itemType === itemType
                );
                setIsBookmarked(bookmarked);
            }
        } catch (error) {
            console.error('Error checking bookmark status:', error);
        }
    };

    const handleBookmark = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (isBookmarked) {
            // Remove bookmark
            await removeBookmark();
        } else {
            // Add bookmark
            setShowCollectionModal(true);
        }
    };

    const saveBookmark = async (collection = 'default', notes = '') => {
        setIsLoading(true);
        
        try {
            const response = await fetch('/api/bookmarks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-user-id': userId
                },
                body: JSON.stringify({
                    itemType,
                    itemId: item._id,
                    collection,
                    notes,
                    analytics: {
                        savedFrom: window.location.pathname,
                        device: /Mobile|Android|iPhone|iPad/.test(navigator.userAgent) ? 'mobile' : 'desktop'
                    }
                })
            });

            if (response.ok) {
                setIsBookmarked(true);
                setShowCollectionModal(false);
                
                // Show success message
                showNotification('Item saved successfully!', 'success');
            } else {
                const error = await response.json();
                showNotification(error.message || 'Failed to save item', 'error');
            }
        } catch (error) {
            console.error('Error saving bookmark:', error);
            showNotification('Failed to save item', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const removeBookmark = async () => {
        setIsLoading(true);
        
        try {
            // First find the bookmark ID
            const response = await fetch('/api/bookmarks', {
                headers: {
                    'x-user-id': userId
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                const bookmark = data.data.bookmarks.find(
                    b => b.itemId === item._id && b.itemType === itemType
                );
                
                if (bookmark) {
                    const deleteResponse = await fetch(`/api/bookmarks/${bookmark._id}`, {
                        method: 'DELETE',
                        headers: {
                            'x-user-id': userId
                        }
                    });
                    
                    if (deleteResponse.ok) {
                        setIsBookmarked(false);
                        showNotification('Item removed from bookmarks', 'info');
                    }
                }
            }
        } catch (error) {
            console.error('Error removing bookmark:', error);
            showNotification('Failed to remove bookmark', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const showNotification = (message, type) => {
        // Simple notification - replace with your notification system
        const notification = document.createElement('div');
        notification.className = `bookmark-notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 6px;
            color: white;
            z-index: 10000;
            font-weight: 500;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6b7280'};
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    };

    return (
        <>
            <button
                onClick={handleBookmark}
                disabled={isLoading}
                className={`bookmark-button ${className} size-${size} ${isBookmarked ? 'bookmarked' : ''} ${isLoading ? 'loading' : ''}`}
                title={isBookmarked ? 'Remove from bookmarks' : 'Save to bookmarks'}
            >
                {isLoading ? (
                    <div className="bookmark-spinner" />
                ) : (
                    <>
                        <svg 
                            width="16" 
                            height="16" 
                            viewBox="0 0 24 24" 
                            fill={isBookmarked ? 'currentColor' : 'none'}
                            stroke="currentColor" 
                            strokeWidth="2"
                        >
                            <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
                        </svg>
                        {showText && (
                            <span className="bookmark-text">
                                {isBookmarked ? 'Saved' : 'Save'}
                            </span>
                        )}
                    </>
                )}
            </button>

            {/* Collection Selection Modal */}
            {showCollectionModal && (
                <CollectionModal
                    onSave={saveBookmark}
                    onClose={() => setShowCollectionModal(false)}
                    itemType={itemType}
                    item={item}
                />
            )}
        </>
    );
};

// Collection selection modal component
const CollectionModal = ({ onSave, onClose, itemType, item }) => {
    const [selectedCollection, setSelectedCollection] = useState('default');
    const [newCollection, setNewCollection] = useState('');
    const [notes, setNotes] = useState('');
    const [collections] = useState([
        { name: 'default', label: 'Default', icon: '📌' },
        { name: 'read-later', label: 'Read Later', icon: '📖' },
        { name: 'favorites', label: 'Favorites', icon: '⭐' },
        { name: 'important', label: 'Important', icon: '🔥' }
    ]);

    const handleSave = () => {
        const collection = newCollection || selectedCollection;
        onSave(collection, notes);
    };

    return (
        <div className="bookmark-modal-overlay" onClick={onClose}>
            <div className="bookmark-modal" onClick={e => e.stopPropagation()}>
                <div className="bookmark-modal-header">
                    <h3>Save to Collection</h3>
                    <button onClick={onClose} className="bookmark-modal-close">×</button>
                </div>
                
                <div className="bookmark-modal-content">
                    <div className="bookmark-item-preview">
                        <h4>{item.title || item.companyName}</h4>
                        <p>{item.summary || item.description}</p>
                    </div>

                    <div className="bookmark-collections">
                        <label>Choose Collection:</label>
                        <div className="collection-options">
                            {collections.map(collection => (
                                <button
                                    key={collection.name}
                                    className={`collection-option ${selectedCollection === collection.name ? 'selected' : ''}`}
                                    onClick={() => setSelectedCollection(collection.name)}
                                >
                                    <span className="collection-icon">{collection.icon}</span>
                                    <span>{collection.label}</span>
                                </button>
                            ))}
                        </div>
                        
                        <div className="new-collection">
                            <input
                                type="text"
                                placeholder="Or create new collection..."
                                value={newCollection}
                                onChange={(e) => setNewCollection(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="bookmark-notes">
                        <label>Notes (optional):</label>
                        <textarea
                            placeholder="Add notes about this item..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows="3"
                        />
                    </div>
                </div>

                <div className="bookmark-modal-actions">
                    <button onClick={onClose} className="btn-cancel">Cancel</button>
                    <button onClick={handleSave} className="btn-save">Save</button>
                </div>
            </div>
        </div>
    );
};

export default BookmarkButton;
