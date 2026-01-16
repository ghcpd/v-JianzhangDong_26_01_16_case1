/**
 * Type Definitions for Book Collection Dashboard
 * 
 * This file contains all TypeScript interfaces and types used throughout the application.
 * Ensures type safety and provides clear data structure documentation.
 */

/**
 * Reading status options for a book
 */
export type ReadingStatus = 'Read' | 'Want to Read';

/**
 * Available book genres
 */
export type Genre = 
  | 'Fiction'
  | 'Non-Fiction'
  | 'Science Fiction'
  | 'Fantasy'
  | 'Mystery'
  | 'Thriller'
  | 'Romance'
  | 'Biography'
  | 'History'
  | 'Self-Help'
  | 'Science'
  | 'Technology'
  | 'Business'
  | 'Philosophy'
  | 'Poetry'
  | 'Other';

/**
 * Main Book interface representing a book in the collection
 */
export interface Book {
  /** Unique identifier for the book */
  id: string;
  
  /** Book title */
  title: string;
  
  /** Array of genres the book belongs to */
  genres: Genre[];
  
  /** Current reading status */
  status: ReadingStatus;
  
  /** User rating (1-5 stars), optional */
  rating?: number;
  
  /** User notes/review, optional */
  notes?: string;
  
  /** Date the book was added to the collection */
  dateAdded: string;
}

/**
 * Statistics for the dashboard
 */
export interface DashboardStats {
  /** Total number of books in collection */
  totalBooks: number;
  
  /** Number of books marked as "Read" */
  booksRead: number;
  
  /** Number of books marked as "Want to Read" */
  booksToRead: number;
  
  /** Average rating across all rated books */
  averageRating: number;
}

/**
 * Genre distribution data for charts
 */
export interface GenreData {
  /** Genre name */
  genre: string;
  
  /** Number of books in this genre */
  count: number;
}

/**
 * Monthly reading trend data for charts
 */
export interface MonthlyData {
  /** Month identifier (e.g., "2025-01") */
  month: string;
  
  /** Number of books added in this month */
  count: number;
}

/**
 * Props for the BookForm component
 */
export interface BookFormProps {
  /** Existing book to edit (optional, if not provided, creates new book) */
  book?: Book;
  
  /** Callback when form is submitted */
  onSubmit: (book: Omit<Book, 'id' | 'dateAdded'>) => void;
  
  /** Callback when form is cancelled */
  onCancel: () => void;
}

/**
 * View mode for the book list
 */
export type ViewMode = 'grid' | 'table';

/**
 * Sort field options
 */
export type SortField = 'title' | 'dateAdded' | 'rating' | 'status';

/**
 * Sort direction
 */
export type SortDirection = 'asc' | 'desc';
