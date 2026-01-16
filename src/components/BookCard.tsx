/**
 * ============================================
 * BOOK CARD COMPONENT
 * ============================================
 * 
 * Card display for a single book.
 * Shows book details with actions for edit/delete.
 * 
 * STYLING:
 * - White card with subtle shadow
 * - Rounded corners (12px)
 * - Hover: Elevated shadow
 * - Status badge with color coding
 */

import React, { useState } from "react";
import { Book } from "../types";
import { theme } from "../styles/theme";
import StarRating from "./StarRating";
import Button from "./Button";

interface BookCardProps {
  /** Book data to display */
  book: Book;
  /** Callback to edit the book */
  onEdit: (book: Book) => void;
  /** Callback to delete the book */
  onDelete: (id: string) => void;
  /** Whether this card is selected for batch operations */
  isSelected?: boolean;
  /** Callback when selection changes */
  onSelect?: (id: string, selected: boolean) => void;
  /** Whether selection mode is active */
  selectionMode?: boolean;
}

/**
 * BookCard Component
 * Renders a card view of a single book with actions
 */
const BookCard: React.FC<BookCardProps> = ({
  book,
  onEdit,
  onDelete,
  isSelected = false,
  onSelect,
  selectionMode = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const styles = {
    card: {
      backgroundColor: theme.colors.neutral.white,
      borderRadius: theme.borderRadius.lg,
      boxShadow: isHovered ? theme.shadows.lg : theme.shadows.sm,
      transition: theme.transitions.normal,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column" as const,
      position: "relative" as const,
      border: isSelected 
        ? `2px solid ${theme.colors.primary.main}` 
        : "2px solid transparent",
    },
    header: {
      padding: theme.spacing.md,
      borderBottom: `1px solid ${theme.colors.neutral.lightGray}`,
    },
    title: {
      fontFamily: theme.typography.fontFamily.display,
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.neutral.black,
      margin: 0,
      marginBottom: theme.spacing.xs,
      lineHeight: 1.3,
    },
    author: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral.mediumGray,
      margin: 0,
    },
    body: {
      padding: theme.spacing.md,
      flex: 1,
    },
    genres: {
      display: "flex",
      flexWrap: "wrap" as const,
      gap: theme.spacing.xs,
      marginBottom: theme.spacing.md,
    },
    genreTag: {
      backgroundColor: theme.colors.neutral.background,
      color: theme.colors.neutral.darkGray,
      padding: `2px ${theme.spacing.sm}`,
      borderRadius: theme.borderRadius.full,
      fontSize: theme.typography.fontSize.xs,
    },
    statusBadge: {
      display: "inline-flex",
      alignItems: "center",
      gap: theme.spacing.xs,
      padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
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
    notes: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral.mediumGray,
      marginTop: theme.spacing.sm,
      fontStyle: "italic",
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical" as const,
      overflow: "hidden",
    },
    footer: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: theme.spacing.md,
      backgroundColor: theme.colors.neutral.background,
      borderTop: `1px solid ${theme.colors.neutral.lightGray}`,
    },
    dateAdded: {
      fontSize: theme.typography.fontSize.xs,
      color: theme.colors.neutral.mediumGray,
    },
    actions: {
      display: "flex",
      gap: theme.spacing.xs,
    },
    checkbox: {
      position: "absolute" as const,
      top: theme.spacing.sm,
      right: theme.spacing.sm,
      width: "20px",
      height: "20px",
      cursor: "pointer",
      accentColor: theme.colors.primary.main,
    },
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

  return (
    <div
      style={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Selection checkbox (visible in selection mode) */}
      {selectionMode && (
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => onSelect?.(book.id, e.target.checked)}
          style={styles.checkbox}
          aria-label={`Select ${book.title}`}
        />
      )}

      {/* Card Header - Title and Author */}
      <div style={styles.header}>
        <h3 style={styles.title}>{book.title}</h3>
        <p style={styles.author}>by {book.author}</p>
      </div>

      {/* Card Body - Status, Genres, Rating, Notes */}
      <div style={styles.body}>
        {/* Status Badge */}
        <div
          style={{
            ...styles.statusBadge,
            ...(book.status === "read" ? styles.readBadge : styles.wantToReadBadge),
          }}
        >
          {book.status === "read" ? "✓ Read" : "📚 Want to Read"}
        </div>

        {/* Genres */}
        <div style={{ ...styles.genres, marginTop: theme.spacing.sm }}>
          {book.genres.map((genre) => (
            <span key={genre} style={styles.genreTag}>
              {genre}
            </span>
          ))}
        </div>

        {/* Rating (only for read books) */}
        {book.status === "read" && book.rating && (
          <StarRating value={book.rating} readOnly size="sm" />
        )}

        {/* Notes preview */}
        {book.notes && <p style={styles.notes}>"{book.notes}"</p>}
      </div>

      {/* Card Footer - Date and Actions */}
      <div style={styles.footer}>
        <span style={styles.dateAdded}>
          {book.dateCompleted
            ? `Completed: ${formatDate(book.dateCompleted)}`
            : `Added: ${formatDate(book.dateAdded)}`}
        </span>
        <div style={styles.actions}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(book)}
            aria-label="Edit book"
          >
            ✏️ Edit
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
      </div>
    </div>
  );
};

export default BookCard;
