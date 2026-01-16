/**
 * ============================================
 * TYPE DEFINITIONS FOR BOOK COLLECTION APP
 * ============================================
 * 
 * This file contains all TypeScript interfaces and types
 * used throughout the application for type safety.
 */

/**
 * Reading status of a book
 * - "read": Book has been completed
 * - "want-to-read": Book is on the reading list
 */
export type ReadingStatus = "read" | "want-to-read";

/**
 * Available book genres for categorization
 */
export type Genre =
  | "Fiction"
  | "Non-Fiction"
  | "Science Fiction"
  | "Fantasy"
  | "Mystery"
  | "Thriller"
  | "Romance"
  | "Biography"
  | "History"
  | "Self-Help"
  | "Technology"
  | "Philosophy"
  | "Poetry"
  | "Horror"
  | "Adventure"
  | "Other";

/**
 * All available genres as a constant array
 * Used for dropdown selections and filters
 */
export const GENRES: Genre[] = [
  "Fiction",
  "Non-Fiction",
  "Science Fiction",
  "Fantasy",
  "Mystery",
  "Thriller",
  "Romance",
  "Biography",
  "History",
  "Self-Help",
  "Technology",
  "Philosophy",
  "Poetry",
  "Horror",
  "Adventure",
  "Other",
];

/**
 * Book entity interface
 * Represents a single book in the collection
 */
export interface Book {
  /** Unique identifier (UUID) */
  id: string;
  /** Book title */
  title: string;
  /** Author name */
  author: string;
  /** Array of genres the book belongs to */
  genres: Genre[];
  /** Current reading status */
  status: ReadingStatus;
  /** Rating from 1-5 stars (optional for want-to-read books) */
  rating?: number;
  /** Personal notes about the book */
  notes?: string;
  /** Date the book was added to collection (ISO string) */
  dateAdded: string;
  /** Date the book was completed (ISO string, only for read books) */
  dateCompleted?: string;
}

/**
 * Form data for creating/editing a book
 * Omits auto-generated fields like id and dateAdded
 */
export interface BookFormData {
  title: string;
  author: string;
  genres: Genre[];
  status: ReadingStatus;
  rating?: number;
  notes?: string;
  dateCompleted?: string;
}

/**
 * Sort options for book list
 */
export type SortField = "title" | "author" | "rating" | "dateAdded" | "dateCompleted";
export type SortOrder = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  order: SortOrder;
}

/**
 * Filter options for book list
 */
export interface FilterConfig {
  searchQuery: string;
  status: ReadingStatus | "all";
  genre: Genre | "all";
  ratingMin?: number;
}

/**
 * Dashboard statistics interface
 */
export interface DashboardStats {
  totalBooks: number;
  booksRead: number;
  booksWantToRead: number;
  averageRating: number;
  genreDistribution: { name: string; value: number }[];
  monthlyReadingTrends: { month: string; count: number }[];
}

/**
 * View mode for book list
 */
export type ViewMode = "table" | "card";
