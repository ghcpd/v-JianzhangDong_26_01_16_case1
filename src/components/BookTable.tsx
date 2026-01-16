/**
 * ============================================
 * BOOK TABLE COMPONENT
 * ============================================
 * 
 * Table view for displaying books in a list format.
 * Supports sorting, selection, and inline actions.
 * 
 * STYLING:
 * - Clean table with alternating row colors
 * - Sortable headers with indicators
 * - Hover states for rows
 * - Selection checkboxes for batch operations
 */

import React from "react";
import { Book, SortConfig, SortField } from "../types";
import { theme } from "../styles/theme";
import StarRating from "./StarRating";
import Button from "./Button";

interface BookTableProps {
  /** Array of books to display */
  books: Book[];
  /** Current sort configuration */
  sortConfig: SortConfig;
  /** Callback when sort changes */
  onSort: (field: SortField) => void;
  /** Callback to edit a book */
  onEdit: (book: Book) => void;
  /** Callback to delete a book */
  onDelete: (id: string) => void;
  /** Selected book IDs for batch operations */
  selectedIds: string[];
  /** Callback when selection changes */
  onSelectionChange: (ids: string[]) => void;
}

/**
 * BookTable Component
 * Renders a sortable table view of books
 */
const BookTable: React.FC<BookTableProps> = ({
  books,
  sortConfig,
  onSort,
  onEdit,
  onDelete,
  selectedIds,
  onSelectionChange,
}) => {
  const styles = {
    container: {
      backgroundColor: theme.colors.neutral.white,
      borderRadius: theme.borderRadius.lg,
      boxShadow: theme.shadows.sm,
      overflow: "hidden",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse" as const,
    },
    th: {
      padding: theme.spacing.md,
      textAlign: "left" as const,
      backgroundColor: theme.colors.neutral.background,
      borderBottom: `2px solid ${theme.colors.neutral.lightGray}`,
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.neutral.darkGray,
      cursor: "pointer",
      userSelect: "none" as const,
      whiteSpace: "nowrap" as const,
    },
    thSortable: {
      display: "flex",
      alignItems: "center",
      gap: theme.spacing.xs,
    },
    tr: {
      borderBottom: `1px solid ${theme.colors.neutral.lightGray}`,
      transition: theme.transitions.fast,
    },
    trHover: {
      backgroundColor: theme.colors.neutral.background,
    },
    trSelected: {
      backgroundColor: `${theme.colors.primary.main}10`,
    },
    td: {
      padding: theme.spacing.md,
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral.darkGray,
      verticalAlign: "middle" as const,
    },
    title: {
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.neutral.black,
    },
    author: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral.mediumGray,
    },
    genres: {
      display: "flex",
      flexWrap: "wrap" as const,
      gap: "4px",
    },
    genreTag: {
      backgroundColor: theme.colors.neutral.background,
      color: theme.colors.neutral.darkGray,
      padding: "2px 8px",
      borderRadius: theme.borderRadius.full,
      fontSize: theme.typography.fontSize.xs,
    },
    statusBadge: {
      display: "inline-flex",
      alignItems: "center",
      padding: "4px 10px",
      borderRadius: theme.borderRadius.full,
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.medium,
    },
    readBadge: {
      backgroundColor: theme.colors.status.readBg,
      color: theme.colors.status.read,
    },
    wantToReadBadge: {
      backgroundColor: theme.colors.status.wantToReadBg,
      color: theme.colors.status.wantToRead,
    },
    actions: {
      display: "flex",
      gap: theme.spacing.xs,
    },
    checkbox: {
      width: "18px",
      height: "18px",
      cursor: "pointer",
      accentColor: theme.colors.primary.main,
    },
    sortIcon: {
      fontSize: "12px",
      opacity: 0.6,
    },
    sortIconActive: {
      opacity: 1,
      color: theme.colors.primary.main,
    },
    empty: {
      textAlign: "center" as const,
      padding: theme.spacing.xxl,
      color: theme.colors.neutral.mediumGray,
    },
  };

  /**
   * Handle "select all" checkbox
   */
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectionChange(books.map((b) => b.id));
    } else {
      onSelectionChange([]);
    }
  };

  /**
   * Handle individual row selection
   */
  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      onSelectionChange([...selectedIds, id]);
    } else {
      onSelectionChange(selectedIds.filter((i) => i !== id));
    }
  };

  /**
   * Get sort indicator for a column
   */
  const getSortIndicator = (field: SortField) => {
    if (sortConfig.field !== field) {
      return <span style={styles.sortIcon}>⇅</span>;
    }
    return (
      <span style={{ ...styles.sortIcon, ...styles.sortIconActive }}>
        {sortConfig.order === "asc" ? "↑" : "↓"}
      </span>
    );
  };

  /**
   * Format date for display
   */
  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const isAllSelected = books.length > 0 && selectedIds.length === books.length;
  const isPartiallySelected = selectedIds.length > 0 && selectedIds.length < books.length;

  return (
    <div style={styles.container}>
      <table style={styles.table}>
        <thead>
          <tr>
            {/* Selection checkbox column */}
            <th style={{ ...styles.th, width: "40px" }}>
              <input
                type="checkbox"
                checked={isAllSelected}
                ref={(el) => {
                  if (el) el.indeterminate = isPartiallySelected;
                }}
                onChange={(e) => handleSelectAll(e.target.checked)}
                style={styles.checkbox}
                aria-label="Select all books"
              />
            </th>
            
            {/* Sortable Title column */}
            <th style={styles.th} onClick={() => onSort("title")}>
              <div style={styles.thSortable}>
                Title {getSortIndicator("title")}
              </div>
            </th>

            {/* Sortable Author column */}
            <th style={styles.th} onClick={() => onSort("author")}>
              <div style={styles.thSortable}>
                Author {getSortIndicator("author")}
              </div>
            </th>

            {/* Genres column (not sortable) */}
            <th style={{ ...styles.th, cursor: "default" }}>Genres</th>

            {/* Status column (not sortable) */}
            <th style={{ ...styles.th, cursor: "default" }}>Status</th>

            {/* Sortable Rating column */}
            <th style={styles.th} onClick={() => onSort("rating")}>
              <div style={styles.thSortable}>
                Rating {getSortIndicator("rating")}
              </div>
            </th>

            {/* Sortable Date column */}
            <th style={styles.th} onClick={() => onSort("dateAdded")}>
              <div style={styles.thSortable}>
                Date Added {getSortIndicator("dateAdded")}
              </div>
            </th>

            {/* Actions column */}
            <th style={{ ...styles.th, cursor: "default", width: "120px" }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan={8} style={styles.empty}>
                <div style={{ fontSize: "48px", marginBottom: theme.spacing.md }}>📚</div>
                <div>No books found. Add your first book to get started!</div>
              </td>
            </tr>
          ) : (
            books.map((book) => {
              const isSelected = selectedIds.includes(book.id);
              return (
                <tr
                  key={book.id}
                  style={{
                    ...styles.tr,
                    ...(isSelected ? styles.trSelected : {}),
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.backgroundColor = theme.colors.neutral.background;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }
                  }}
                >
                  {/* Selection checkbox */}
                  <td style={styles.td}>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => handleSelectRow(book.id, e.target.checked)}
                      style={styles.checkbox}
                      aria-label={`Select ${book.title}`}
                    />
                  </td>

                  {/* Title */}
                  <td style={styles.td}>
                    <span style={styles.title}>{book.title}</span>
                  </td>

                  {/* Author */}
                  <td style={styles.td}>
                    <span style={styles.author}>{book.author}</span>
                  </td>

                  {/* Genres */}
                  <td style={styles.td}>
                    <div style={styles.genres}>
                      {book.genres.slice(0, 2).map((genre) => (
                        <span key={genre} style={styles.genreTag}>
                          {genre}
                        </span>
                      ))}
                      {book.genres.length > 2 && (
                        <span style={styles.genreTag}>
                          +{book.genres.length - 2}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Status */}
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        ...(book.status === "read"
                          ? styles.readBadge
                          : styles.wantToReadBadge),
                      }}
                    >
                      {book.status === "read" ? "✓ Read" : "📚 Want"}
                    </span>
                  </td>

                  {/* Rating */}
                  <td style={styles.td}>
                    {book.rating ? (
                      <StarRating value={book.rating} readOnly size="sm" />
                    ) : (
                      <span style={{ color: theme.colors.neutral.mediumGray }}>
                        —
                      </span>
                    )}
                  </td>

                  {/* Date Added */}
                  <td style={styles.td}>
                    {formatDate(book.dateAdded)}
                  </td>

                  {/* Actions */}
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(book)}
                        aria-label="Edit book"
                      >
                        ✏️
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(book.id)}
                        style={{ color: theme.colors.accent.error }}
                        aria-label="Delete book"
                      >
                        🗑️
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BookTable;
