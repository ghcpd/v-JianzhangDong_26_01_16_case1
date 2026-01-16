/**
 * BookForm Component
 * 
 * Form for adding a new book or editing an existing one.
 * Supports all book properties including multi-select genres.
 * 
 * DESIGN NOTES:
 * - Clean form layout with clear labels
 * - Soft blue accents for interactive elements
 * - Generous spacing for comfortable data entry
 * - Multi-select genre chips for better UX
 */

import React, { useState } from 'react';
import { Book, Genre, ReadingStatus } from '../types';
import './BookForm.css';

interface BookFormProps {
  book?: Book;
  onSubmit: (book: Omit<Book, 'id' | 'dateAdded'>) => void;
  onCancel: () => void;
}

// Available genres for selection
const AVAILABLE_GENRES: Genre[] = [
  'Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery',
  'Thriller', 'Romance', 'Biography', 'History', 'Self-Help',
  'Science', 'Technology', 'Business', 'Philosophy', 'Poetry', 'Other'
];

const BookForm: React.FC<BookFormProps> = ({ book, onSubmit, onCancel }) => {
  // Form state
  const [title, setTitle] = useState(book?.title || '');
  const [genres, setGenres] = useState<Genre[]>(book?.genres || []);
  const [status, setStatus] = useState<ReadingStatus>(book?.status || 'Want to Read');
  const [rating, setRating] = useState<number | undefined>(book?.rating);
  const [notes, setNotes] = useState(book?.notes || '');

  /**
   * Handle genre toggle (add/remove from selection)
   */
  const toggleGenre = (genre: Genre) => {
    if (genres.includes(genre)) {
      setGenres(genres.filter(g => g !== genre));
    } else {
      setGenres([...genres, genre]);
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!title.trim()) {
      alert('Please enter a book title');
      return;
    }
    
    if (genres.length === 0) {
      alert('Please select at least one genre');
      return;
    }

    // Submit form data
    onSubmit({
      title: title.trim(),
      genres,
      status,
      rating: rating || undefined,
      notes: notes.trim() || undefined
    });
  };

  return (
    <div className="book-form-overlay">
      <div className="book-form-container">
        <div className="form-header">
          <h2>{book ? 'Edit Book' : 'Add New Book'}</h2>
          <button className="close-btn" onClick={onCancel} aria-label="Close form">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="book-form">
          {/* Title Input */}
          <div className="form-group">
            <label htmlFor="title">
              Book Title <span className="required">*</span>
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter book title"
              className="form-input"
              autoFocus
            />
          </div>

          {/* Genre Selection */}
          <div className="form-group">
            <label>
              Genres <span className="required">*</span>
            </label>
            <div className="genre-selector">
              {AVAILABLE_GENRES.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  className={`genre-chip ${genres.includes(genre) ? 'selected' : ''}`}
                  onClick={() => toggleGenre(genre)}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {/* Reading Status */}
          <div className="form-group">
            <label htmlFor="status">
              Reading Status <span className="required">*</span>
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as ReadingStatus)}
              className="form-select"
            >
              <option value="Want to Read">Want to Read</option>
              <option value="Read">Read</option>
            </select>
          </div>

          {/* Rating */}
          <div className="form-group">
            <label htmlFor="rating">Rating (Optional)</label>
            <div className="rating-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${rating && star <= rating ? 'filled' : ''}`}
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                >
                  ★
                </button>
              ))}
              {rating && (
                <button
                  type="button"
                  className="clear-rating"
                  onClick={() => setRating(undefined)}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="form-group">
            <label htmlFor="notes">Notes (Optional)</label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add your thoughts, review, or notes about this book..."
              className="form-textarea"
              rows={4}
            />
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" className="btn btn-cancel" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-submit">
              {book ? 'Update Book' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;
