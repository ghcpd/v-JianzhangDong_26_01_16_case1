/**
 * BookCard Component
 * 
 * Displays a single book in a card format with all relevant information.
 * Used in grid view mode of the book list.
 * 
 * DESIGN NOTES:
 * - Card background: White (#FFFFFF) with subtle shadow for depth
 * - Border radius: 12px for modern, soft appearance
 * - Padding: 24px for comfortable spacing
 * - Hover effect: Slight elevation increase for interactivity
 */

import React from 'react';
import { Book } from '../types';
import { formatDate } from '../utils/storage';
import './BookCard.css';

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onEdit, onDelete }) => {
  /**
   * Handle delete with confirmation dialog
   */
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${book.title}"?`)) {
      onDelete(book.id);
    }
  };

  /**
   * Render star rating visualization
   */
  const renderRating = () => {
    if (!book.rating) return <span className="no-rating">Not rated</span>;
    
    return (
      <div className="rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span 
            key={star} 
            className={`star ${star <= book.rating! ? 'filled' : ''}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="book-card">
      {/* Book Title - Primary information */}
      <h3 className="book-title">{book.title}</h3>
      
      {/* Reading Status Badge */}
      <div className={`status-badge ${book.status === 'Read' ? 'read' : 'want-to-read'}`}>
        {book.status}
      </div>
      
      {/* Genres - Displayed as tags */}
      <div className="genres">
        {book.genres.map((genre, index) => (
          <span key={index} className="genre-tag">
            {genre}
          </span>
        ))}
      </div>
      
      {/* Rating Display */}
      <div className="rating-section">
        {renderRating()}
      </div>
      
      {/* Notes Section */}
      {book.notes && (
        <div className="notes-section">
          <p className="notes">{book.notes}</p>
        </div>
      )}
      
      {/* Metadata: Date Added */}
      <div className="metadata">
        <span className="date-added">Added: {formatDate(book.dateAdded)}</span>
      </div>
      
      {/* Action Buttons */}
      <div className="card-actions">
        <button 
          className="btn btn-edit" 
          onClick={() => onEdit(book)}
          aria-label={`Edit ${book.title}`}
        >
          Edit
        </button>
        <button 
          className="btn btn-delete" 
          onClick={handleDelete}
          aria-label={`Delete ${book.title}`}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BookCard;
