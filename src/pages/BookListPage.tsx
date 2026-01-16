/**
 * ============================================
 * BOOK LIST PAGE
 * ============================================
 * 
 * Main page for viewing and managing the book collection.
 * Supports card and table views, search, filter, and batch operations.
 * 
 * FEATURES:
 * - Add new book (opens modal form)
 * - Edit existing book (opens modal form)
 * - Delete book (with confirmation dialog)
 * - Batch update selected books
 * - Search by title/author
 * - Filter by status and genre
 * - Sort by various fields
 * - Switch between card and table views
 * 
 * LAYOUT:
 * - Full-width responsive grid for cards
 * - Table view for dense data display
 * - Floating action button for adding books
 */

import React, { useState, useMemo } from "react";
import { useBooks } from "../context/BookContext";
import { Book, BookFormData, FilterConfig, SortConfig, SortField, ViewMode, ReadingStatus } from "../types";
import { theme } from "../styles/theme";
import Header from "../components/Header";
import Button from "../components/Button";
import BookCard from "../components/BookCard";
import BookTable from "../components/BookTable";
import BookForm from "../components/BookForm";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import SearchFilterBar from "../components/SearchFilterBar";

interface BookListPageProps {
  /** Callback to navigate to dashboard */
  onNavigateToDashboard: () => void;
}

/**
 * BookListPage Component
 * Main page for book collection management
 */
const BookListPage: React.FC<BookListPageProps> = ({ onNavigateToDashboard }) => {
  // Get book context
  const { books, addBook, updateBook, deleteBook, batchUpdateBooks, getFilteredBooks } = useBooks();

  // View state
  const [viewMode, setViewMode] = useState<ViewMode>("card");
  
  // Filter and sort state
  const [filter, setFilter] = useState<FilterConfig>({
    searchQuery: "",
    status: "all",
    genre: "all",
  });
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: "dateAdded",
    order: "desc",
  });

  // Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [deleteBookId, setDeleteBookId] = useState<string | null>(null);
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  
  // Selection state for batch operations
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Get filtered and sorted books
  const filteredBooks = useMemo(
    () => getFilteredBooks(filter, sortConfig),
    [getFilteredBooks, filter, sortConfig]
  );

  /**
   * Handle sort column click
   */
  const handleSort = (field: SortField) => {
    setSortConfig((prev) => ({
      field,
      order: prev.field === field && prev.order === "asc" ? "desc" : "asc",
    }));
  };

  /**
   * Handle adding a new book
   */
  const handleAddBook = (data: BookFormData) => {
    addBook(data);
    setIsAddModalOpen(false);
    console.log("✅ Book added successfully");
  };

  /**
   * Handle updating a book
   */
  const handleUpdateBook = (data: BookFormData) => {
    if (editingBook) {
      updateBook(editingBook.id, data);
      setEditingBook(null);
      console.log("✅ Book updated successfully");
    }
  };

  /**
   * Handle deleting a book
   */
  const handleDeleteBook = () => {
    if (deleteBookId) {
      deleteBook(deleteBookId);
      setDeleteBookId(null);
      setSelectedIds((prev) => prev.filter((id) => id !== deleteBookId));
      console.log("✅ Book deleted successfully");
    }
  };

  /**
   * Handle batch status update
   */
  const handleBatchStatusUpdate = (status: ReadingStatus) => {
    batchUpdateBooks(selectedIds, { status });
    setSelectedIds([]);
    setIsBatchModalOpen(false);
    console.log("✅ Batch update completed");
  };

  /**
   * Get book title for delete confirmation
   */
  const getDeleteBookTitle = (): string => {
    if (!deleteBookId) return "";
    const book = books.find((b) => b.id === deleteBookId);
    return book?.title || "this book";
  };

  const styles = {
    page: {
      minHeight: "100vh",
      backgroundColor: theme.colors.neutral.background,
    },
    content: {
      maxWidth: "1400px",
      margin: "0 auto",
      padding: theme.spacing.lg,
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: theme.spacing.lg,
      flexWrap: "wrap" as const,
      gap: theme.spacing.md,
    },
    title: {
      fontFamily: theme.typography.fontFamily.display,
      fontSize: theme.typography.fontSize["2xl"],
      color: theme.colors.neutral.black,
      margin: 0,
    },
    subtitle: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral.mediumGray,
      marginTop: theme.spacing.xs,
    },
    actions: {
      display: "flex",
      gap: theme.spacing.sm,
      alignItems: "center",
    },
    cardGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
      gap: theme.spacing.lg,
      marginTop: theme.spacing.lg,
    },
    batchBar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: theme.colors.primary.main,
      color: theme.colors.neutral.white,
      padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.md,
    },
    batchActions: {
      display: "flex",
      gap: theme.spacing.sm,
    },
    emptyState: {
      textAlign: "center" as const,
      padding: theme.spacing.xxl,
      color: theme.colors.neutral.mediumGray,
    },
  };

  return (
    <div style={styles.page}>
      {/* Navigation Header */}
      <Header activeTab="books" onTabChange={(tab) => {
        if (tab === "dashboard") onNavigateToDashboard();
      }} />

      <div style={styles.content}>
        {/* Page Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>📚 My Book Collection</h1>
            <p style={styles.subtitle}>
              {filteredBooks.length} of {books.length} books
            </p>
          </div>
          <div style={styles.actions}>
            <Button
              variant="primary"
              onClick={() => setIsAddModalOpen(true)}
              icon="+"
            >
              Add Book
            </Button>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <SearchFilterBar
          filter={filter}
          onFilterChange={setFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* Batch Operations Bar (visible when items selected) */}
        {selectedIds.length > 0 && (
          <div style={styles.batchBar}>
            <span>{selectedIds.length} book(s) selected</span>
            <div style={styles.batchActions}>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsBatchModalOpen(true)}
              >
                Batch Update Status
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedIds([])}
                style={{ color: theme.colors.neutral.white }}
              >
                Clear Selection
              </Button>
            </div>
          </div>
        )}

        {/* Book Display - Card or Table View */}
        {viewMode === "card" ? (
          <div style={styles.cardGrid}>
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onEdit={setEditingBook}
                onDelete={setDeleteBookId}
                isSelected={selectedIds.includes(book.id)}
                onSelect={(id, selected) => {
                  if (selected) {
                    setSelectedIds((prev) => [...prev, id]);
                  } else {
                    setSelectedIds((prev) => prev.filter((i) => i !== id));
                  }
                }}
                selectionMode={selectedIds.length > 0}
              />
            ))}
          </div>
        ) : (
          <div style={{ marginTop: theme.spacing.lg }}>
            <BookTable
              books={filteredBooks}
              sortConfig={sortConfig}
              onSort={handleSort}
              onEdit={setEditingBook}
              onDelete={setDeleteBookId}
              selectedIds={selectedIds}
              onSelectionChange={setSelectedIds}
            />
          </div>
        )}

        {/* Empty State */}
        {filteredBooks.length === 0 && filter.searchQuery === "" && filter.status === "all" && filter.genre === "all" && (
          <div style={styles.emptyState}>
            <div style={{ fontSize: "64px", marginBottom: theme.spacing.lg }}>📚</div>
            <h3>Your bookshelf is empty</h3>
            <p>Start building your collection by adding your first book!</p>
            <Button
              variant="primary"
              onClick={() => setIsAddModalOpen(true)}
              style={{ marginTop: theme.spacing.md }}
            >
              Add Your First Book
            </Button>
          </div>
        )}

        {/* No Results State */}
        {filteredBooks.length === 0 && (filter.searchQuery !== "" || filter.status !== "all" || filter.genre !== "all") && (
          <div style={styles.emptyState}>
            <div style={{ fontSize: "64px", marginBottom: theme.spacing.lg }}>🔍</div>
            <h3>No books found</h3>
            <p>Try adjusting your search or filters</p>
            <Button
              variant="secondary"
              onClick={() => setFilter({ searchQuery: "", status: "all", genre: "all" })}
              style={{ marginTop: theme.spacing.md }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {/* Add Book Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Book"
        size="lg"
      >
        <BookForm
          onSubmit={handleAddBook}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Edit Book Modal */}
      <Modal
        isOpen={editingBook !== null}
        onClose={() => setEditingBook(null)}
        title="Edit Book"
        size="lg"
      >
        {editingBook && (
          <BookForm
            initialData={{
              title: editingBook.title,
              author: editingBook.author,
              genres: editingBook.genres,
              status: editingBook.status,
              rating: editingBook.rating,
              notes: editingBook.notes,
              dateCompleted: editingBook.dateCompleted,
            }}
            onSubmit={handleUpdateBook}
            onCancel={() => setEditingBook(null)}
          />
        )}
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteBookId !== null}
        onClose={() => setDeleteBookId(null)}
        onConfirm={handleDeleteBook}
        title="Delete Book"
        message={`Are you sure you want to delete "${getDeleteBookTitle()}"? This action cannot be undone.`}
        confirmText="Delete"
        variant="danger"
      />

      {/* Batch Update Modal */}
      <Modal
        isOpen={isBatchModalOpen}
        onClose={() => setIsBatchModalOpen(false)}
        title="Batch Update Status"
        size="sm"
      >
        <div style={{ padding: theme.spacing.md, textAlign: "center" }}>
          <p style={{ marginBottom: theme.spacing.lg }}>
            Update status for {selectedIds.length} selected book(s):
          </p>
          <div style={{ display: "flex", gap: theme.spacing.md, justifyContent: "center" }}>
            <Button
              variant="primary"
              onClick={() => handleBatchStatusUpdate("read")}
            >
              ✓ Mark as Read
            </Button>
            <Button
              variant="secondary"
              onClick={() => handleBatchStatusUpdate("want-to-read")}
            >
              📚 Want to Read
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default BookListPage;
