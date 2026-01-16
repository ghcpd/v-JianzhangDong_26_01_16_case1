/**
 * ============================================
 * BOOK FORM COMPONENT
 * ============================================
 * 
 * Form for adding and editing books.
 * Includes validation and genre multi-select.
 * 
 * FIELDS:
 * - Title (required)
 * - Author (required)
 * - Genres (multi-select, at least one required)
 * - Status (Read / Want to Read)
 * - Rating (1-5 stars, optional for want-to-read)
 * - Notes (optional textarea)
 * - Date Completed (for read books)
 * 
 * STYLING:
 * - Clean form layout with proper spacing
 * - Input focus states with blue outline
 * - Validation error messages in red
 */

import React, { useState, useEffect } from "react";
import { BookFormData, Genre, GENRES, ReadingStatus } from "../types";
import { theme } from "../styles/theme";
import Button from "./Button";
import StarRating from "./StarRating";

interface BookFormProps {
  /** Initial data for editing (undefined for new book) */
  initialData?: BookFormData;
  /** Callback when form is submitted */
  onSubmit: (data: BookFormData) => void;
  /** Callback to cancel form */
  onCancel: () => void;
  /** Whether form is in loading state */
  isLoading?: boolean;
}

/**
 * BookForm Component
 * Renders a form for creating or editing books
 */
const BookForm: React.FC<BookFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  // Form state
  const [title, setTitle] = useState(initialData?.title || "");
  const [author, setAuthor] = useState(initialData?.author || "");
  const [genres, setGenres] = useState<Genre[]>(initialData?.genres || []);
  const [status, setStatus] = useState<ReadingStatus>(initialData?.status || "want-to-read");
  const [rating, setRating] = useState<number>(initialData?.rating || 0);
  const [notes, setNotes] = useState(initialData?.notes || "");
  const [dateCompleted, setDateCompleted] = useState(initialData?.dateCompleted || "");
  
  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset form when initialData changes
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setAuthor(initialData.author);
      setGenres(initialData.genres);
      setStatus(initialData.status);
      setRating(initialData.rating || 0);
      setNotes(initialData.notes || "");
      setDateCompleted(initialData.dateCompleted || "");
    }
  }, [initialData]);

  /**
   * Toggle a genre in the selection
   */
  const handleGenreToggle = (genre: Genre) => {
    setGenres((prev) =>
      prev.includes(genre)
        ? prev.filter((g) => g !== genre)
        : [...prev, genre]
    );
    // Clear genre error when user selects one
    if (errors.genres) {
      setErrors((prev) => ({ ...prev, genres: "" }));
    }
  };

  /**
   * Validate form fields
   */
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    }
    if (!author.trim()) {
      newErrors.author = "Author is required";
    }
    if (genres.length === 0) {
      newErrors.genres = "Select at least one genre";
    }
    if (status === "read" && !dateCompleted) {
      newErrors.dateCompleted = "Completion date is required for read books";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    const formData: BookFormData = {
      title: title.trim(),
      author: author.trim(),
      genres,
      status,
      rating: status === "read" ? rating : undefined,
      notes: notes.trim() || undefined,
      dateCompleted: status === "read" ? dateCompleted : undefined,
    };

    onSubmit(formData);
  };

  const styles = {
    form: {
      display: "flex",
      flexDirection: "column" as const,
      gap: theme.spacing.md,
    },
    field: {
      display: "flex",
      flexDirection: "column" as const,
      gap: theme.spacing.xs,
    },
    label: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.neutral.darkGray,
    },
    required: {
      color: theme.colors.accent.error,
    },
    input: {
      padding: theme.spacing.sm,
      border: `1px solid ${theme.colors.neutral.lightGray}`,
      borderRadius: theme.borderRadius.md,
      fontSize: theme.typography.fontSize.base,
      fontFamily: theme.typography.fontFamily.primary,
      transition: theme.transitions.fast,
      outline: "none",
    },
    inputError: {
      borderColor: theme.colors.accent.error,
    },
    inputFocus: {
      borderColor: theme.colors.primary.main,
      boxShadow: `0 0 0 3px ${theme.colors.primary.main}20`,
    },
    textarea: {
      minHeight: "100px",
      resize: "vertical" as const,
    },
    error: {
      fontSize: theme.typography.fontSize.xs,
      color: theme.colors.accent.error,
    },
    genreGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
      gap: theme.spacing.sm,
    },
    genreChip: {
      padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
      border: `1px solid ${theme.colors.neutral.lightGray}`,
      borderRadius: theme.borderRadius.full,
      fontSize: theme.typography.fontSize.sm,
      cursor: "pointer",
      transition: theme.transitions.fast,
      textAlign: "center" as const,
      backgroundColor: theme.colors.neutral.white,
      color: theme.colors.neutral.darkGray,
    },
    genreChipSelected: {
      backgroundColor: theme.colors.primary.main,
      borderColor: theme.colors.primary.main,
      color: theme.colors.neutral.white,
    },
    statusGroup: {
      display: "flex",
      gap: theme.spacing.sm,
    },
    statusButton: {
      flex: 1,
      padding: theme.spacing.md,
      border: `2px solid ${theme.colors.neutral.lightGray}`,
      borderRadius: theme.borderRadius.md,
      cursor: "pointer",
      transition: theme.transitions.fast,
      textAlign: "center" as const,
      backgroundColor: theme.colors.neutral.white,
    },
    statusButtonActive: {
      borderColor: theme.colors.primary.main,
      backgroundColor: `${theme.colors.primary.main}10`,
    },
    row: {
      display: "flex",
      gap: theme.spacing.md,
    },
    footer: {
      display: "flex",
      justifyContent: "flex-end",
      gap: theme.spacing.sm,
      marginTop: theme.spacing.md,
      paddingTop: theme.spacing.md,
      borderTop: `1px solid ${theme.colors.neutral.lightGray}`,
    },
  };

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      {/* Title field */}
      <div style={styles.field}>
        <label style={styles.label}>
          Title <span style={styles.required}>*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors((prev) => ({ ...prev, title: "" }));
          }}
          placeholder="Enter book title"
          style={{
            ...styles.input,
            ...(errors.title ? styles.inputError : {}),
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = theme.colors.primary.main;
            e.currentTarget.style.boxShadow = `0 0 0 3px ${theme.colors.primary.main}20`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = errors.title 
              ? theme.colors.accent.error 
              : theme.colors.neutral.lightGray;
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        {errors.title && <span style={styles.error}>{errors.title}</span>}
      </div>

      {/* Author field */}
      <div style={styles.field}>
        <label style={styles.label}>
          Author <span style={styles.required}>*</span>
        </label>
        <input
          type="text"
          value={author}
          onChange={(e) => {
            setAuthor(e.target.value);
            if (errors.author) setErrors((prev) => ({ ...prev, author: "" }));
          }}
          placeholder="Enter author name"
          style={{
            ...styles.input,
            ...(errors.author ? styles.inputError : {}),
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = theme.colors.primary.main;
            e.currentTarget.style.boxShadow = `0 0 0 3px ${theme.colors.primary.main}20`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = errors.author 
              ? theme.colors.accent.error 
              : theme.colors.neutral.lightGray;
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        {errors.author && <span style={styles.error}>{errors.author}</span>}
      </div>

      {/* Genres multi-select */}
      <div style={styles.field}>
        <label style={styles.label}>
          Genres <span style={styles.required}>*</span>
        </label>
        <div style={styles.genreGrid}>
          {GENRES.map((genre) => (
            <div
              key={genre}
              style={{
                ...styles.genreChip,
                ...(genres.includes(genre) ? styles.genreChipSelected : {}),
              }}
              onClick={() => handleGenreToggle(genre)}
            >
              {genre}
            </div>
          ))}
        </div>
        {errors.genres && <span style={styles.error}>{errors.genres}</span>}
      </div>

      {/* Reading status */}
      <div style={styles.field}>
        <label style={styles.label}>
          Status <span style={styles.required}>*</span>
        </label>
        <div style={styles.statusGroup}>
          <div
            style={{
              ...styles.statusButton,
              ...(status === "read" ? styles.statusButtonActive : {}),
            }}
            onClick={() => setStatus("read")}
          >
            <div style={{ fontSize: "24px", marginBottom: theme.spacing.xs }}>✓</div>
            <div style={{ fontWeight: theme.typography.fontWeight.medium }}>Read</div>
            <div style={{ fontSize: theme.typography.fontSize.sm, color: theme.colors.neutral.mediumGray }}>
              Already finished
            </div>
          </div>
          <div
            style={{
              ...styles.statusButton,
              ...(status === "want-to-read" ? styles.statusButtonActive : {}),
            }}
            onClick={() => setStatus("want-to-read")}
          >
            <div style={{ fontSize: "24px", marginBottom: theme.spacing.xs }}>📚</div>
            <div style={{ fontWeight: theme.typography.fontWeight.medium }}>Want to Read</div>
            <div style={{ fontSize: theme.typography.fontSize.sm, color: theme.colors.neutral.mediumGray }}>
              On my list
            </div>
          </div>
        </div>
      </div>

      {/* Conditional fields for "read" status */}
      {status === "read" && (
        <>
          {/* Rating */}
          <div style={styles.field}>
            <label style={styles.label}>Rating</label>
            <StarRating value={rating} onChange={setRating} size="lg" />
          </div>

          {/* Date completed */}
          <div style={styles.field}>
            <label style={styles.label}>
              Date Completed <span style={styles.required}>*</span>
            </label>
            <input
              type="date"
              value={dateCompleted}
              onChange={(e) => {
                setDateCompleted(e.target.value);
                if (errors.dateCompleted) setErrors((prev) => ({ ...prev, dateCompleted: "" }));
              }}
              style={{
                ...styles.input,
                ...(errors.dateCompleted ? styles.inputError : {}),
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = theme.colors.primary.main;
                e.currentTarget.style.boxShadow = `0 0 0 3px ${theme.colors.primary.main}20`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = errors.dateCompleted 
                  ? theme.colors.accent.error 
                  : theme.colors.neutral.lightGray;
                e.currentTarget.style.boxShadow = "none";
              }}
            />
            {errors.dateCompleted && <span style={styles.error}>{errors.dateCompleted}</span>}
          </div>
        </>
      )}

      {/* Notes */}
      <div style={styles.field}>
        <label style={styles.label}>Notes (Optional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add your thoughts about this book..."
          style={{
            ...styles.input,
            ...styles.textarea,
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = theme.colors.primary.main;
            e.currentTarget.style.boxShadow = `0 0 0 3px ${theme.colors.primary.main}20`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = theme.colors.neutral.lightGray;
            e.currentTarget.style.boxShadow = "none";
          }}
        />
      </div>

      {/* Form actions */}
      <div style={styles.footer}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" isLoading={isLoading}>
          {initialData ? "Save Changes" : "Add Book"}
        </Button>
      </div>
    </form>
  );
};

export default BookForm;
