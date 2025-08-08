import React, { useState, useEffect } from 'react';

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

      const res = await fetch(`/api/bookmarks?${params}`, { headers: { 'x-user-id': userId } });
      if (res.ok) {
        const data = await res.json();
        setBookmarks(data.data.bookmarks);
      }
    } catch (err) {
      console.error('Error loading bookmarks:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadCollections = async () => {
    try {
      const res = await fetch('/api/bookmarks/collections', { headers: { 'x-user-id': userId } });
      if (res.ok) {
        const data = await res.json();
        setCollections(data.data);
      }
    } catch (err) {
      console.error('Error loading collections:', err);
    }
  };

  const updateBookmarkStatus = async (id, status) => {
    await fetch(`/api/bookmarks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-user-id': userId },
      body: JSON.stringify({ status })
    });
    loadBookmarks();
  };

  const deleteBookmark = async (id) => {
    if (!confirm('Remove this bookmark?')) return;
    await fetch(`/api/bookmarks/${id}`, { method: 'DELETE', headers: { 'x-user-id': userId } });
    loadBookmarks();
  };

  const isDeadlineSoon = (deadline) => {
    if (!deadline) return false;
    const days = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return days <= 7 && days >= 0;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-500">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-primary-500 rounded-full animate-spin mb-3"></div>
        Loading your saved items...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">My Saved Items</h1>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Total Saved" value={bookmarks.length} />
          <StatCard label="Unread" value={bookmarks.filter(b => b.status === 'saved').length} />
          <StatCard label="Expiring Soon" value={bookmarks.filter(b => isDeadlineSoon(b.itemData.deadline)).length} />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <FilterSelect label="Type" value={filters.itemType} onChange={(v) => setFilters({ ...filters, itemType: v })} options={[
          { value: 'all', label: 'All Types' },
          { value: 'news', label: 'News Articles' },
          { value: 'internship', label: 'Internships' },
          { value: 'job', label: 'Jobs' }
        ]} />
        <FilterSelect label="Status" value={filters.status} onChange={(v) => setFilters({ ...filters, status: v })} options={[
          { value: 'all', label: 'All Status' },
          { value: 'saved', label: 'Saved' },
          { value: 'read', label: 'Read' },
          { value: 'applied', label: 'Applied' },
          { value: 'completed', label: 'Completed' }
        ]} />
        <FilterSelect label="Collection" value={filters.collection} onChange={(v) => setFilters({ ...filters, collection: v })} options={[
          { value: 'all', label: 'All Collections' },
          ...collections.map(c => ({ value: c._id, label: `${c._id} (${c.count})` }))
        ]} />
        <div className="flex flex-col">
          <label className="text-xs text-gray-500">Search</label>
          <input type="text" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            placeholder="Search saved items..." className="px-3 py-2 border rounded-lg text-sm" />
        </div>
        <FilterSelect label="Sort" value={filters.sort} onChange={(v) => setFilters({ ...filters, sort: v })} options={[
          { value: 'recent', label: 'Most Recent' },
          { value: 'alphabetical', label: 'Alphabetical' },
          { value: 'deadline', label: 'By Deadline' },
          { value: 'priority', label: 'By Priority' }
        ]} />
      </div>

      {/* Bookmarks */}
      <div className="grid gap-4">
        {bookmarks.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-10 bg-white rounded-xl border border-gray-100 shadow-sm">
            <span className="text-3xl">📌</span>
            <h3 className="font-medium mt-2">No saved items yet</h3>
            <p className="text-sm text-gray-500">Start bookmarking to see them here!</p>
          </div>
        ) : (
          bookmarks.map(b => (
            <BookmarkCard key={b._id} bookmark={b} onStatusUpdate={updateBookmarkStatus} onDelete={deleteBookmark} />
          ))
        )}
      </div>
    </div>
  );
};

const StatCard = ({ label, value }) => (
  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
    <div className="text-xl font-bold text-gray-900">{value}</div>
    <div className="text-sm text-gray-500">{label}</div>
  </div>
);

const FilterSelect = ({ label, value, onChange, options }) => (
  <div className="flex flex-col">
    <label className="text-xs text-gray-500">{label}</label>
    <select value={value} onChange={(e) => onChange(e.target.value)} className="px-3 py-2 border rounded-lg text-sm">
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const BookmarkCard = ({ bookmark, onStatusUpdate, onDelete }) => {
  const { itemData, status, createdAt } = bookmark;

  const statusColors = {
    saved: 'bg-gray-400',
    read: 'bg-green-500',
    applied: 'bg-purple-500',
    completed: 'bg-yellow-500'
  };

  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span>{bookmark.itemType === 'news' ? '📰' : bookmark.itemType === 'internship' ? '🎓' : '💼'}</span>
          <span className="text-xs text-gray-500">{new Date(createdAt).toLocaleDateString()}</span>
        </div>
        <span className={`text-xs text-white px-2 py-1 rounded ${statusColors[status]}`}>{status}</span>
      </div>
      <a href={itemData.link} target="_blank" rel="noopener noreferrer" className="font-medium text-gray-900 hover:text-primary-600">
        {itemData.title}
      </a>
      {itemData.summary && <p className="text-sm text-gray-500 mt-1">{itemData.summary}</p>}
      <div className="flex gap-2 mt-3">
        <select value={status} onChange={(e) => onStatusUpdate(bookmark._id, e.target.value)} className="px-2 py-1 border rounded text-sm">
          <option value="saved">Saved</option>
          <option value="read">Read</option>
          <option value="applied">Applied</option>
          <option value="completed">Completed</option>
        </select>
        <button onClick={() => onDelete(bookmark._id)} className="text-red-500 hover:text-red-700 text-sm">🗑️ Delete</button>
      </div>
    </div>
  );
};

export default SavedItemsPage;
