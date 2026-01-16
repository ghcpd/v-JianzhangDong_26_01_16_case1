/**
 * BookList Component
 * 
 * Main component for displaying all books with search, sort, and filter functionality.
 * Supports both grid (cards) and table view modes.
 * 
 * FEATURES:
 * - Search by title
 * - Sort by multiple fields
 * - Filter by reading status
 * - Toggle between grid and table views
 * - Batch selection for future batch operations
 */

import React, { useState, useMemo } from 'react';
import { Book, SortField, SortDirection, ViewMode } from '../types';
import BookCard from './BookCard';
import './BookList.css';
import { formatDate } from '../utils/storage';

interface BookListProps {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
  onBatchDelete: (ids: string[]) => void;
}

const BookList: React.FC<BookListProps> = ({ books, onEdit, onDelete, onBatchDelete }) => {
  // View and filter state
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('dateAdded');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Read' | 'Want to Read'>('all');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  /**
   * Filter and sort books based on current state
   */
  const filteredAndSortedBooks = useMemo(() => {
    let result = [...books];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(book => 
        book.title.toLowerCase().includes(query) ||
        book.genres.some(genre => genre.toLowerCase().includes(query)) ||
        book.notes?.toLowerCase().includes(query)
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter(book => book.status === statusFilter);
    }

    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0;
      
      switch (sortField) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'dateAdded':
          comparison = new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
          break;
        case 'rating':
          comparison = (a.rating || 0) - (b.rating || 0);
          break;
        case 'status':
          comparison = a.status.localeCompare(b.status);
          break;
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [books, searchQuery, sortField, sortDirection, statusFilter]);

  /**
   * Handle sort field change
   */
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  /**
   * Handle row selection
   */
  const toggleSelection = (id: string) => {
    const newSelection = new Set(selectedIds);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedIds(newSelection);
  };

  /**
   * Handle batch delete
   */
  const handleBatchDelete = () => {
    if (selectedIds.size === 0) return;
    
    if (window.confirm(`Are you sure you want to delete ${selectedIds.size} selected book(s)?`)) {
      onBatchDelete(Array.from(selectedIds));
      setSelectedIds(new Set());
    }
  };

  /**
   * Render star rating
   */
  const renderRating = (rating?: number) => {
    if (!rating) return <span className="no-rating-text">-</span>;
    return (
      <span className="rating-display">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={`star-small ${star <= rating ? 'filled' : ''}`}>
            ★
          </span>
        ))}
      </span>
    );
  };

  return (
    <div className="book-list-container">
      {/* Controls Bar */}
      <div className="controls-bar">
        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search books by title, genre, or notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Filters and Sort */}
        <div className="filter-controls">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="filter-select"
          >
            <option value="all">All Books</option>
            <option value="Read">Read</option>
            <option value="Want to Read">Want to Read</option>
          </select>

          {/* Sort */}
          <select
            value={sortField}
            onChange={(e) => setSortField(e.target.value as SortField)}
            className="filter-select"
          >
            <option value="dateAdded">Date Added</option>
            <option value="title">Title</option>
            <option value="rating">Rating</option>
            <option value="status">Status</option>
          </select>

          {/* Sort Direction */}
          <button
            className="sort-direction-btn"
            onClick={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')}
            title={`Sort ${sortDirection === 'asc' ? 'Descending' : 'Ascending'}`}
          >
            {sortDirection === 'asc' ? '↑' : '↓'}
          </button>

          {/* View Toggle */}
          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              ⊞
            </button>
            <button
              className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Table View"
            >
              ≡
            </button>
          </div>
        </div>
      </div>

      {/* Batch Actions */}
      {selectedIds.size > 0 && (
        <div className="batch-actions">
          <span className="selection-count">{selectedIds.size} selected</span>
          <button className="btn btn-batch-delete" onClick={handleBatchDelete}>
            Delete Selected
          </button>
          <button className="btn btn-clear" onClick={() => setSelectedIds(new Set())}>
            Clear Selection
          </button>
        </div>
      )}

      {/* Results Count */}
      <div className="results-info">
        Showing {filteredAndSortedBooks.length} of {books.length} books
      </div>

      {/* Book Display */}
      {filteredAndSortedBooks.length === 0 ? (
        <div className="empty-state">
          <p>No books found</p>
          {searchQuery && <p className="empty-hint">Try adjusting your search or filters</p>}
        </div>
      ) : viewMode === 'grid' ? (
        <div className="books-grid">
          {filteredAndSortedBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="table-container">
          <table className="books-table">
            <thead>
              <tr>
                <th className="checkbox-col">
                  <input
                    type="checkbox"
                    checked={selectedIds.size === filteredAndSortedBooks.length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedIds(new Set(filteredAndSortedBooks.map(b => b.id)));
                      } else {
                        setSelectedIds(new Set());
                      }
                    }}
                  />
                </th>
                <th onClick={() => handleSort('title')} className="sortable">
                  Title {sortField === 'title' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th>Genres</th>
                <th onClick={() => handleSort('status')} className="sortable">
                  Status {sortField === 'status' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('rating')} className="sortable">
                  Rating {sortField === 'rating' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('dateAdded')} className="sortable">
                  Date Added {sortField === 'dateAdded' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedBooks.map((book) => (
                <tr key={book.id}>
                  <td className="checkbox-col">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(book.id)}
                      onChange={() => toggleSelection(book.id)}
                    />
                  </td>
                  <td className="title-cell">{book.title}</td>
                  <td>
                    <div className="genres-cell">
                      {book.genres.map((genre, i) => (
                        <span key={i} className="genre-badge">{genre}</span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge-small ${book.status === 'Read' ? 'read' : 'want-to-read'}`}>
                      {book.status}
                    </span>
                  </td>
                  <td>{renderRating(book.rating)}</td>
                  <td>{formatDate(book.dateAdded)}</td>
                  <td className="actions-cell">
                    <button className="btn-icon" onClick={() => onEdit(book)} title="Edit">
                      ✎
                    </button>
                    <button 
                      className="btn-icon delete" 
                      onClick={() => {
                        if (window.confirm(`Delete "${book.title}"?`)) {
                          onDelete(book.id);
                        }
                      }}
                      title="Delete"
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BookList;
