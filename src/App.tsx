/**
 * Main App Component
 * 
 * Entry point of the application.
 * Manages application state and navigation between Dashboard and Book List views.
 * 
 * FEATURES:
 * - Tab-based navigation (Dashboard / My Books)
 * - Book CRUD operations
 * - Persistent storage using localStorage
 * - Sample data initialization
 */

import React, { useState, useEffect } from 'react';
import { Book } from './types';
import { loadBooks, saveBooks, generateId } from './utils/storage';
import Dashboard from './components/Dashboard';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import './App.css';

type View = 'dashboard' | 'books';

function App() {
  // Application state
  const [books, setBooks] = useState<Book[]>([]);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [editingBook, setEditingBook] = useState<Book | undefined>(undefined);
  const [showForm, setShowForm] = useState(false);

  /**
   * Load books from localStorage on mount
   */
  useEffect(() => {
    const loadedBooks = loadBooks();
    
    // If no books exist, add sample data for demonstration
    if (loadedBooks.length === 0) {
      const sampleBooks: Book[] = [
        {
          id: generateId(),
          title: "The Great Gatsby",
          genres: ['Fiction'],
          status: 'Read',
          rating: 5,
          notes: "A masterpiece of American literature. The symbolism and prose are exceptional.",
          dateAdded: new Date('2025-12-15').toISOString()
        },
        {
          id: generateId(),
          title: "Sapiens: A Brief History of Humankind",
          genres: ['Non-Fiction', 'History', 'Science'],
          status: 'Read',
          rating: 4,
          notes: "Fascinating perspective on human evolution and society.",
          dateAdded: new Date('2026-01-05').toISOString()
        },
        {
          id: generateId(),
          title: "Project Hail Mary",
          genres: ['Science Fiction'],
          status: 'Want to Read',
          notes: "Heard great things about this one!",
          dateAdded: new Date('2026-01-10').toISOString()
        },
        {
          id: generateId(),
          title: "Atomic Habits",
          genres: ['Self-Help', 'Business'],
          status: 'Read',
          rating: 5,
          notes: "Life-changing book about building good habits. Highly practical.",
          dateAdded: new Date('2025-11-20').toISOString()
        },
        {
          id: generateId(),
          title: "The Midnight Library",
          genres: ['Fiction', 'Fantasy'],
          status: 'Want to Read',
          dateAdded: new Date('2026-01-12').toISOString()
        }
      ];
      
      setBooks(sampleBooks);
      saveBooks(sampleBooks);
    } else {
      setBooks(loadedBooks);
    }
  }, []);

  /**
   * Save books to localStorage whenever they change
   */
  useEffect(() => {
    if (books.length > 0) {
      saveBooks(books);
    }
  }, [books]);

  /**
   * Add a new book
   */
  const handleAddBook = (bookData: Omit<Book, 'id' | 'dateAdded'>) => {
    const newBook: Book = {
      ...bookData,
      id: generateId(),
      dateAdded: new Date().toISOString()
    };
    
    setBooks([...books, newBook]);
    setShowForm(false);
  };

  /**
   * Update an existing book
   */
  const handleUpdateBook = (bookData: Omit<Book, 'id' | 'dateAdded'>) => {
    if (!editingBook) return;
    
    setBooks(books.map(book => 
      book.id === editingBook.id 
        ? { ...bookData, id: editingBook.id, dateAdded: editingBook.dateAdded }
        : book
    ));
    
    setEditingBook(undefined);
    setShowForm(false);
  };

  /**
   * Delete a book
   */
  const handleDeleteBook = (id: string) => {
    setBooks(books.filter(book => book.id !== id));
  };

  /**
   * Batch delete books
   */
  const handleBatchDelete = (ids: string[]) => {
    setBooks(books.filter(book => !ids.includes(book.id)));
  };

  /**
   * Open form for editing
   */
  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  /**
   * Open form for adding new book
   */
  const handleNewBook = () => {
    setEditingBook(undefined);
    setShowForm(true);
  };

  /**
   * Cancel form
   */
  const handleCancelForm = () => {
    setEditingBook(undefined);
    setShowForm(false);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="app-title">📚 Book Collection Dashboard</h1>
            <p className="app-subtitle">Track your reading journey</p>
          </div>
          {currentView === 'books' && (
            <button className="btn btn-primary" onClick={handleNewBook}>
              + Add Book
            </button>
          )}
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="nav-tabs">
        <button
          className={`nav-tab ${currentView === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentView('dashboard')}
        >
          <span className="tab-icon">📊</span>
          Dashboard
        </button>
        <button
          className={`nav-tab ${currentView === 'books' ? 'active' : ''}`}
          onClick={() => setCurrentView('books')}
        >
          <span className="tab-icon">📚</span>
          My Books ({books.length})
        </button>
      </nav>

      {/* Main Content */}
      <main className="app-content">
        {currentView === 'dashboard' ? (
          <Dashboard books={books} />
        ) : (
          <BookList
            books={books}
            onEdit={handleEditBook}
            onDelete={handleDeleteBook}
            onBatchDelete={handleBatchDelete}
          />
        )}
      </main>

      {/* Book Form Modal */}
      {showForm && (
        <BookForm
          book={editingBook}
          onSubmit={editingBook ? handleUpdateBook : handleAddBook}
          onCancel={handleCancelForm}
        />
      )}

      {/* Footer */}
      <footer className="app-footer">
        <p>Personal Book Collection Dashboard © 2026</p>
      </footer>
    </div>
  );
}

export default App;
