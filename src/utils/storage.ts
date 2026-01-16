/**
 * Storage Utility Functions
 * 
 * Handles local storage operations for persisting book data.
 * All data is stored in the browser's localStorage.
 */

import { Book } from '../types';

const STORAGE_KEY = 'book_collection';

/**
 * Load books from localStorage
 * @returns Array of books from storage, or empty array if none exist
 */
export const loadBooks = (): Book[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading books from localStorage:', error);
  }
  return [];
};

/**
 * Save books to localStorage
 * @param books - Array of books to save
 */
export const saveBooks = (books: Book[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  } catch (error) {
    console.error('Error saving books to localStorage:', error);
  }
};

/**
 * Generate a unique ID for a new book
 * Uses timestamp and random number for uniqueness
 * @returns Unique string ID
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Format date to readable string
 * @param dateString - ISO date string
 * @returns Formatted date string (e.g., "Jan 16, 2026")
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};
