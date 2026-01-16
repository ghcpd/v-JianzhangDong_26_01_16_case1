/**
 * ============================================
 * SEARCH AND FILTER BAR COMPONENT
 * ============================================
 * 
 * Search input and filter controls for the book list.
 * Includes search, status filter, genre filter, and view toggle.
 * 
 * STYLING:
 * - White card with subtle shadow
 * - Responsive flex layout
 * - Clear input with icon
 * - Dropdown selects with custom styling
 */

import React from "react";
import { FilterConfig, Genre, GENRES, ReadingStatus, ViewMode } from "../types";
import { theme } from "../styles/theme";

interface SearchFilterBarProps {
  /** Current filter configuration */
  filter: FilterConfig;
  /** Callback when filter changes */
  onFilterChange: (filter: FilterConfig) => void;
  /** Current view mode */
  viewMode: ViewMode;
  /** Callback when view mode changes */
  onViewModeChange: (mode: ViewMode) => void;
}

/**
 * SearchFilterBar Component
 * Renders search input and filter dropdowns
 */
const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  filter,
  onFilterChange,
  viewMode,
  onViewModeChange,
}) => {
  const styles = {
    container: {
      backgroundColor: theme.colors.neutral.white,
      borderRadius: theme.borderRadius.lg,
      boxShadow: theme.shadows.sm,
      padding: theme.spacing.md,
      display: "flex",
      flexWrap: "wrap" as const,
      gap: theme.spacing.md,
      alignItems: "center",
    },
    searchWrapper: {
      flex: "1 1 300px",
      position: "relative" as const,
    },
    searchIcon: {
      position: "absolute" as const,
      left: theme.spacing.sm,
      top: "50%",
      transform: "translateY(-50%)",
      color: theme.colors.neutral.mediumGray,
      fontSize: "18px",
    },
    searchInput: {
      width: "100%",
      padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      paddingLeft: "36px",
      border: `1px solid ${theme.colors.neutral.lightGray}`,
      borderRadius: theme.borderRadius.md,
      fontSize: theme.typography.fontSize.base,
      fontFamily: theme.typography.fontFamily.primary,
      outline: "none",
      transition: theme.transitions.fast,
    },
    select: {
      padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      border: `1px solid ${theme.colors.neutral.lightGray}`,
      borderRadius: theme.borderRadius.md,
      fontSize: theme.typography.fontSize.base,
      fontFamily: theme.typography.fontFamily.primary,
      backgroundColor: theme.colors.neutral.white,
      cursor: "pointer",
      outline: "none",
      minWidth: "140px",
    },
    viewToggle: {
      display: "flex",
      gap: "2px",
      backgroundColor: theme.colors.neutral.lightGray,
      borderRadius: theme.borderRadius.md,
      padding: "2px",
    },
    viewButton: {
      padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
      border: "none",
      borderRadius: theme.borderRadius.sm,
      cursor: "pointer",
      fontSize: "18px",
      transition: theme.transitions.fast,
      backgroundColor: "transparent",
      color: theme.colors.neutral.mediumGray,
    },
    viewButtonActive: {
      backgroundColor: theme.colors.neutral.white,
      color: theme.colors.primary.main,
      boxShadow: theme.shadows.sm,
    },
    filterLabel: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral.mediumGray,
      marginRight: theme.spacing.xs,
    },
    filterGroup: {
      display: "flex",
      alignItems: "center",
      gap: theme.spacing.xs,
    },
  };

  return (
    <div style={styles.container}>
      {/* Search Input */}
      <div style={styles.searchWrapper}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Search by title or author..."
          value={filter.searchQuery}
          onChange={(e) =>
            onFilterChange({ ...filter, searchQuery: e.target.value })
          }
          style={styles.searchInput}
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

      {/* Status Filter */}
      <div style={styles.filterGroup}>
        <span style={styles.filterLabel}>Status:</span>
        <select
          value={filter.status}
          onChange={(e) =>
            onFilterChange({
              ...filter,
              status: e.target.value as ReadingStatus | "all",
            })
          }
          style={styles.select}
        >
          <option value="all">All Status</option>
          <option value="read">Read</option>
          <option value="want-to-read">Want to Read</option>
        </select>
      </div>

      {/* Genre Filter */}
      <div style={styles.filterGroup}>
        <span style={styles.filterLabel}>Genre:</span>
        <select
          value={filter.genre}
          onChange={(e) =>
            onFilterChange({
              ...filter,
              genre: e.target.value as Genre | "all",
            })
          }
          style={styles.select}
        >
          <option value="all">All Genres</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {/* View Mode Toggle */}
      <div style={styles.viewToggle}>
        <button
          style={{
            ...styles.viewButton,
            ...(viewMode === "card" ? styles.viewButtonActive : {}),
          }}
          onClick={() => onViewModeChange("card")}
          title="Card View"
          aria-label="Card view"
        >
          ▦
        </button>
        <button
          style={{
            ...styles.viewButton,
            ...(viewMode === "table" ? styles.viewButtonActive : {}),
          }}
          onClick={() => onViewModeChange("table")}
          title="Table View"
          aria-label="Table view"
        >
          ☰
        </button>
      </div>
    </div>
  );
};

export default SearchFilterBar;
