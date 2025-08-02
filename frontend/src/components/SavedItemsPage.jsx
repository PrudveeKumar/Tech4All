// components/SavedItemsPage.jsx - User's saved items dashboard
import React, { useState, useEffect } from 'react';
import BookmarkButton from './BookmarkButton';
import './SavedItemsPage.css';

const SavedItemsPage = ({ userId = 'default-user' }) => {
    const [bookmarks, setBookmarks] = useState([]);
    const [collections, setCollections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        itemType: 'all',
        status: 'all',
        collection: 'all',
        search: '',
        sort: 'recent'
    });
    const [selectedBookmarks, setSelectedBookmarks] = useState([]);
    const [showBulkActions, setShowBulkActions] = useState(false);

    useEffect(() => {
        loadBookmarks();
        loadCollections();
    }, [filters, userId]);

    const loadBookmarks = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value && value !== 'all') {
                    params.append(key, value);
                }
            });

            const response = await fetch(`/api/bookmarks?${params.toString()}`, {
                headers: {
                    'x-user-id': userId
                }
            });

            if (response.ok) {
                const data = await response.json();
                setBookmarks(data.data.bookmarks);
            }
        } catch (error) {
            console.error('Error loading bookmarks:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadCollections = async () => {
        try {
            const response = await fetch('/api/bookmarks/collections', {
                headers: {
                    'x-user-id': userId
                }
            });

            if (response.ok) {
                const data = await response.json();
                setCollections(data.data);
            }
        } catch (error) {
            console.error('Error loading collections:', error);
        }
    };

    const updateBookmarkStatus = async (bookmarkId, newStatus) => {
        try {
            const response = await fetch(`/api/bookmarks/${bookmarkId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'x-user-id': userId
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (response.ok) {
                loadBookmarks(); // Refresh the list
            }
        } catch (error) {
            console.error('Error updating bookmark:', error);
        }
    };

    const deleteBookmark = async (bookmarkId) => {
        if (!confirm('Are you sure you want to remove this bookmark?')) return;

        try {
            const response = await fetch(`/api/bookmarks/${bookmarkId}`, {
                method: 'DELETE',
                headers: {
                    'x-user-id': userId
                }
            });

            if (response.ok) {
                loadBookmarks(); // Refresh the list
            }
        } catch (error) {
            console.error('Error deleting bookmark:', error);
        }
    };

    const handleBulkAction = async (action) => {
        if (selectedBookmarks.length === 0) return;

        try {
            const response = await fetch('/api/bookmarks/bulk', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-user-id': userId
                },
                body: JSON.stringify({
                    operation: action,
                    bookmarkIds: selectedBookmarks,
                    updates: action === 'update' ? { status: 'read' } : {}
                })
            });

            if (response.ok) {
                setSelectedBookmarks([]);
                setShowBulkActions(false);
                loadBookmarks();
            }
        } catch (error) {
            console.error('Error with bulk action:', error);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'read': return '#10b981';
            case 'applied': return '#8b5cf6';
            case 'completed': return '#f59e0b';
            default: return '#6b7280';
        }
    };

    const isDeadlineApproaching = (deadline) => {
        if (!deadline) return false;
        const today = new Date();
        const deadlineDate = new Date(deadline);
        const diffDays = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));
        return diffDays <= 7 && diffDays >= 0;
    };

    if (loading) {
        return (
            <div className="saved-items-loading">
                <div className="loading-spinner"></div>
                <p>Loading your saved items...</p>
            </div>
        );
    }

    return (
        <div className="saved-items-page">
            {/* Header */}
            <div className="saved-items-header">
                <h1>My Saved Items</h1>
                <div className="saved-items-stats">
                    <div className="stat-card">
                        <span className="stat-number">{bookmarks.length}</span>
                        <span className="stat-label">Total Saved</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">
                            {bookmarks.filter(b => b.status === 'saved').length}
                        </span>
                        <span className="stat-label">Unread</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">
                            {bookmarks.filter(b => isDeadlineApproaching(b.itemData.deadline)).length}
                        </span>
                        <span className="stat-label">Expiring Soon</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="saved-items-filters">
                <div className="filter-group">
                    <label>Type:</label>
                    <select 
                        value={filters.itemType} 
                        onChange={(e) => setFilters({...filters, itemType: e.target.value})}
                    >
                        <option value="all">All Types</option>
                        <option value="news">News Articles</option>
                        <option value="internship">Internships</option>
                        <option value="job">Jobs</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Status:</label>
                    <select 
                        value={filters.status} 
                        onChange={(e) => setFilters({...filters, status: e.target.value})}
                    >
                        <option value="all">All Status</option>
                        <option value="saved">Saved</option>
                        <option value="read">Read</option>
                        <option value="applied">Applied</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Collection:</label>
                    <select 
                        value={filters.collection} 
                        onChange={(e) => setFilters({...filters, collection: e.target.value})}
                    >
                        <option value="all">All Collections</option>
                        {collections.map(collection => (
                            <option key={collection._id} value={collection._id}>
                                {collection._id} ({collection.count})
                            </option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Search:</label>
                    <input
                        type="text"
                        placeholder="Search saved items..."
                        value={filters.search}
                        onChange={(e) => setFilters({...filters, search: e.target.value})}
                    />
                </div>

                <div className="filter-group">
                    <label>Sort:</label>
                    <select 
                        value={filters.sort} 
                        onChange={(e) => setFilters({...filters, sort: e.target.value})}
                    >
                        <option value="recent">Most Recent</option>
                        <option value="alphabetical">Alphabetical</option>
                        <option value="deadline">By Deadline</option>
                        <option value="priority">By Priority</option>
                    </select>
                </div>
            </div>

            {/* Bulk Actions */}
            {selectedBookmarks.length > 0 && (
                <div className="bulk-actions">
                    <span>{selectedBookmarks.length} items selected</span>
                    <div className="bulk-buttons">
                        <button onClick={() => handleBulkAction('update')}>
                            Mark as Read
                        </button>
                        <button onClick={() => handleBulkAction('delete')} className="danger">
                            Delete Selected
                        </button>
                        <button onClick={() => setSelectedBookmarks([])}>
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Bookmarks List */}
            <div className="saved-items-list">
                {bookmarks.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📌</div>
                        <h3>No saved items yet</h3>
                        <p>Start bookmarking articles, internships, and jobs to see them here!</p>
                    </div>
                ) : (
                    bookmarks.map(bookmark => (
                        <BookmarkCard
                            key={bookmark._id}
                            bookmark={bookmark}
                            onStatusUpdate={updateBookmarkStatus}
                            onDelete={deleteBookmark}
                            isSelected={selectedBookmarks.includes(bookmark._id)}
                            onSelect={(selected) => {
                                if (selected) {
                                    setSelectedBookmarks([...selectedBookmarks, bookmark._id]);
                                } else {
                                    setSelectedBookmarks(selectedBookmarks.filter(id => id !== bookmark._id));
                                }
                            }}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

// Individual bookmark card component
const BookmarkCard = ({ bookmark, onStatusUpdate, onDelete, isSelected, onSelect }) => {
    const { itemData, status, notes, tags, createdAt, viewCount } = bookmark;
    const [showNotes, setShowNotes] = useState(false);

    const getTypeIcon = (type) => {
        switch (type) {
            case 'news': return '📰';
            case 'internship': return '🎓';
            case 'job': return '💼';
            default: return '📌';
        }
    };

    const isDeadlineApproaching = (deadline) => {
        if (!deadline) return false;
        const today = new Date();
        const deadlineDate = new Date(deadline);
        const diffDays = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));
        return diffDays <= 7 && diffDays >= 0;
    };

    return (
        <div className={`bookmark-card ${isSelected ? 'selected' : ''}`}>
            <div className="bookmark-card-header">
                <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={(e) => onSelect(e.target.checked)}
                />
                <span className="bookmark-type-icon">
                    {getTypeIcon(bookmark.itemType)}
                </span>
                <div className="bookmark-meta">
                    <span className="bookmark-type">{bookmark.itemType}</span>
                    <span className="bookmark-date">{formatDate(createdAt)}</span>
                </div>
                <div 
                    className="bookmark-status"
                    style={{ backgroundColor: getStatusColor(status) }}
                >
                    {status}
                </div>
            </div>

            <div className="bookmark-card-content">
                <h3 className="bookmark-title">
                    <a 
                        href={itemData.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        onClick={() => fetch(`/api/bookmarks/${bookmark._id}/view`, {
                            method: 'POST',
                            headers: { 'x-user-id': 'default-user' }
                        })}
                    >
                        {itemData.title}
                    </a>
                </h3>

                {itemData.summary && (
                    <p className="bookmark-summary">{itemData.summary}</p>
                )}

                <div className="bookmark-details">
                    {itemData.companyName && (
                        <span className="detail-item">
                            🏢 {itemData.companyName}
                        </span>
                    )}
                    {itemData.location && (
                        <span className="detail-item">
                            📍 {itemData.location}
                        </span>
                    )}
                    {itemData.source && (
                        <span className="detail-item">
                            📡 {itemData.source}
                        </span>
                    )}
                    {itemData.deadline && (
                        <span 
                            className={`detail-item deadline ${isDeadlineApproaching(itemData.deadline) ? 'urgent' : ''}`}
                        >
                            ⏰ {formatDate(itemData.deadline)}
                        </span>
                    )}
                </div>

                {tags && tags.length > 0 && (
                    <div className="bookmark-tags">
                        {tags.map((tag, index) => (
                            <span key={index} className="tag">{tag}</span>
                        ))}
                    </div>
                )}

                {notes && (
                    <div className="bookmark-notes">
                        <button 
                            className="notes-toggle"
                            onClick={() => setShowNotes(!showNotes)}
                        >
                            📝 {showNotes ? 'Hide' : 'Show'} Notes
                        </button>
                        {showNotes && <p className="notes-content">{notes}</p>}
                    </div>
                )}
            </div>

            <div className="bookmark-card-actions">
                <select
                    value={status}
                    onChange={(e) => onStatusUpdate(bookmark._id, e.target.value)}
                    className="status-select"
                >
                    <option value="saved">Saved</option>
                    <option value="read">Read</option>
                    <option value="applied">Applied</option>
                    <option value="completed">Completed</option>
                </select>

                <span className="view-count">👁️ {viewCount || 0}</span>

                <button
                    onClick={() => onDelete(bookmark._id)}
                    className="delete-button"
                    title="Remove bookmark"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
};

// Helper function to format dates
const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

export default SavedItemsPage;
