/**
 * ============================================
 * BOOK CONTEXT - GLOBAL STATE MANAGEMENT
 * ============================================
 * 
 * This context provides centralized state management for the book collection.
 * It handles CRUD operations and persists data to localStorage.
 * 
 * Features:
 * - Add, edit, delete books
 * - Batch update functionality
 * - Automatic localStorage persistence
 * - Filter and sort capabilities
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { Book, BookFormData, FilterConfig, SortConfig, DashboardStats } from "../types";

// Storage key for localStorage persistence
const STORAGE_KEY = "book-collection-data";

/**
 * Sample data for initial population
 * Provides a realistic starting point for the dashboard
 */
const sampleBooks: Book[] = [
  {
    id: uuidv4(),
    title: "The Midnight Library",
    author: "Matt Haig",
    genres: ["Fiction", "Fantasy"],
    status: "read",
    rating: 5,
    notes: "A beautiful exploration of life's possibilities. Highly recommend!",
    dateAdded: "2025-09-15",
    dateCompleted: "2025-09-28",
  },
  {
    id: uuidv4(),
    title: "Atomic Habits",
    author: "James Clear",
    genres: ["Self-Help", "Non-Fiction"],
    status: "read",
    rating: 5,
    notes: "Life-changing book about building good habits.",
    dateAdded: "2025-08-01",
    dateCompleted: "2025-08-20",
  },
  {
    id: uuidv4(),
    title: "Project Hail Mary",
    author: "Andy Weir",
    genres: ["Science Fiction", "Adventure"],
    status: "read",
    rating: 5,
    notes: "Incredible sci-fi adventure. Couldn't put it down!",
    dateAdded: "2025-07-10",
    dateCompleted: "2025-07-25",
  },
  {
    id: uuidv4(),
    title: "Dune",
    author: "Frank Herbert",
    genres: ["Science Fiction", "Fantasy"],
    status: "read",
    rating: 4,
    notes: "Epic world-building. The beginning is slow but worth it.",
    dateAdded: "2025-06-01",
    dateCompleted: "2025-06-30",
  },
  {
    id: uuidv4(),
    title: "The Psychology of Money",
    author: "Morgan Housel",
    genres: ["Non-Fiction", "Self-Help"],
    status: "read",
    rating: 4,
    notes: "Great insights on financial behavior.",
    dateAdded: "2025-10-01",
    dateCompleted: "2025-10-15",
  },
  {
    id: uuidv4(),
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genres: ["Mystery", "Thriller"],
    status: "read",
    rating: 4,
    notes: "Unexpected twist at the end!",
    dateAdded: "2025-11-01",
    dateCompleted: "2025-11-10",
  },
  {
    id: uuidv4(),
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    genres: ["Fiction", "Romance"],
    status: "want-to-read",
    dateAdded: "2025-12-01",
  },
  {
    id: uuidv4(),
    title: "The Three-Body Problem",
    author: "Liu Cixin",
    genres: ["Science Fiction"],
    status: "want-to-read",
    dateAdded: "2025-12-05",
  },
  {
    id: uuidv4(),
    title: "Sapiens",
    author: "Yuval Noah Harari",
    genres: ["History", "Non-Fiction"],
    status: "want-to-read",
    notes: "Recommended by multiple friends.",
    dateAdded: "2025-12-10",
  },
  {
    id: uuidv4(),
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    genres: ["Fantasy", "Adventure"],
    status: "want-to-read",
    dateAdded: "2025-12-15",
  },
];

/**
 * Context interface defining all available actions and state
 */
interface BookContextType {
  // State
  books: Book[];
  isLoading: boolean;
  
  // CRUD Operations
  addBook: (data: BookFormData) => void;
  updateBook: (id: string, data: Partial<BookFormData>) => void;
  deleteBook: (id: string) => void;
  batchUpdateBooks: (ids: string[], data: Partial<BookFormData>) => void;
  
  // Utility functions
  getBookById: (id: string) => Book | undefined;
  getFilteredBooks: (filter: FilterConfig, sort: SortConfig) => Book[];
  getDashboardStats: () => DashboardStats;
}

// Create context with undefined default
const BookContext = createContext<BookContextType | undefined>(undefined);

/**
 * BookProvider Component
 * Wraps the application and provides book state to all children
 */
export const BookProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Load books from localStorage on mount
   * Uses sample data if no saved data exists
   */
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        const parsedBooks = JSON.parse(savedData);
        setBooks(parsedBooks);
      } else {
        // Initialize with sample data for demo purposes
        setBooks(sampleBooks);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleBooks));
      }
    } catch (error) {
      console.error("Error loading books from storage:", error);
      setBooks(sampleBooks);
    }
    setIsLoading(false);
  }, []);

  /**
   * Save books to localStorage whenever the collection changes
   */
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    }
  }, [books, isLoading]);

  /**
   * Add a new book to the collection
   * Automatically generates ID and adds dateAdded
   */
  const addBook = useCallback((data: BookFormData) => {
    const newBook: Book = {
      ...data,
      id: uuidv4(),
      dateAdded: new Date().toISOString().split("T")[0],
    };
    setBooks((prev) => [newBook, ...prev]);
    console.log("📚 Book added:", newBook.title);
  }, []);

  /**
   * Update an existing book by ID
   */
  const updateBook = useCallback((id: string, data: Partial<BookFormData>) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, ...data } : book
      )
    );
    console.log("✏️ Book updated:", id);
  }, []);

  /**
   * Delete a book by ID
   */
  const deleteBook = useCallback((id: string) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
    console.log("🗑️ Book deleted:", id);
  }, []);

  /**
   * Batch update multiple books at once
   * Useful for bulk operations like marking multiple books as read
   */
  const batchUpdateBooks = useCallback((ids: string[], data: Partial<BookFormData>) => {
    setBooks((prev) =>
      prev.map((book) =>
        ids.includes(book.id) ? { ...book, ...data } : book
      )
    );
    console.log("📦 Batch updated:", ids.length, "books");
  }, []);

  /**
   * Get a single book by ID
   */
  const getBookById = useCallback(
    (id: string) => books.find((book) => book.id === id),
    [books]
  );

  /**
   * Get filtered and sorted list of books
   * Applies search, status, genre, and rating filters
   */
  const getFilteredBooks = useCallback(
    (filter: FilterConfig, sort: SortConfig): Book[] => {
      let filtered = [...books];

      // Apply search filter (searches title and author)
      if (filter.searchQuery) {
        const query = filter.searchQuery.toLowerCase();
        filtered = filtered.filter(
          (book) =>
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query)
        );
      }

      // Apply status filter
      if (filter.status !== "all") {
        filtered = filtered.filter((book) => book.status === filter.status);
      }

      // Apply genre filter
      if (filter.genre !== "all") {
        filtered = filtered.filter((book) =>
          book.genres.includes(filter.genre as any)
        );
      }

      // Apply minimum rating filter
      if (filter.ratingMin !== undefined) {
        filtered = filtered.filter(
          (book) => (book.rating || 0) >= filter.ratingMin!
        );
      }

      // Apply sorting
      filtered.sort((a, b) => {
        let comparison = 0;
        
        switch (sort.field) {
          case "title":
            comparison = a.title.localeCompare(b.title);
            break;
          case "author":
            comparison = a.author.localeCompare(b.author);
            break;
          case "rating":
            comparison = (a.rating || 0) - (b.rating || 0);
            break;
          case "dateAdded":
            comparison = new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
            break;
          case "dateCompleted":
            const dateA = a.dateCompleted ? new Date(a.dateCompleted).getTime() : 0;
            const dateB = b.dateCompleted ? new Date(b.dateCompleted).getTime() : 0;
            comparison = dateA - dateB;
            break;
        }

        return sort.order === "asc" ? comparison : -comparison;
      });

      return filtered;
    },
    [books]
  );

  /**
   * Calculate dashboard statistics
   * Returns totals, averages, and data for charts
   */
  const getDashboardStats = useCallback((): DashboardStats => {
    const totalBooks = books.length;
    const booksRead = books.filter((b) => b.status === "read").length;
    const booksWantToRead = books.filter((b) => b.status === "want-to-read").length;

    // Calculate average rating (only for read books with ratings)
    const ratedBooks = books.filter((b) => b.rating !== undefined);
    const averageRating =
      ratedBooks.length > 0
        ? ratedBooks.reduce((sum, b) => sum + (b.rating || 0), 0) / ratedBooks.length
        : 0;

    // Calculate genre distribution
    const genreCounts: Record<string, number> = {};
    books.forEach((book) => {
      book.genres.forEach((genre) => {
        genreCounts[genre] = (genreCounts[genre] || 0) + 1;
      });
    });
    const genreDistribution = Object.entries(genreCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    // Calculate monthly reading trends (last 6 months)
    const monthlyTrends: Record<string, number> = {};
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthKey = date.toLocaleString("default", { month: "short", year: "2-digit" });
      monthlyTrends[monthKey] = 0;
    }

    books.forEach((book) => {
      if (book.dateCompleted) {
        const completedDate = new Date(book.dateCompleted);
        const monthKey = completedDate.toLocaleString("default", { month: "short", year: "2-digit" });
        if (monthlyTrends.hasOwnProperty(monthKey)) {
          monthlyTrends[monthKey]++;
        }
      }
    });

    const monthlyReadingTrends = Object.entries(monthlyTrends).map(([month, count]) => ({
      month,
      count,
    }));

    return {
      totalBooks,
      booksRead,
      booksWantToRead,
      averageRating: Math.round(averageRating * 10) / 10,
      genreDistribution,
      monthlyReadingTrends,
    };
  }, [books]);

  const value: BookContextType = {
    books,
    isLoading,
    addBook,
    updateBook,
    deleteBook,
    batchUpdateBooks,
    getBookById,
    getFilteredBooks,
    getDashboardStats,
  };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
};

/**
 * Custom hook to access book context
 * Throws error if used outside of BookProvider
 */
export const useBooks = (): BookContextType => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error("useBooks must be used within a BookProvider");
  }
  return context;
};

export default BookContext;
