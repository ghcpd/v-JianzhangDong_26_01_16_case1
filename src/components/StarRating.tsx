/**
 * ============================================
 * STAR RATING COMPONENT
 * ============================================
 * 
 * Interactive star rating display and input.
 * Shows 1-5 stars with hover preview.
 * 
 * STYLING:
 * - Active star: Gold (#F59E0B)
 * - Inactive star: Light gray
 * - Hover: Shows preview of potential rating
 */

import React, { useState } from "react";
import { theme } from "../styles/theme";

interface StarRatingProps {
  /** Current rating value (1-5) */
  value?: number;
  /** Callback when rating changes */
  onChange?: (rating: number) => void;
  /** Whether the rating is read-only */
  readOnly?: boolean;
  /** Size of stars */
  size?: "sm" | "md" | "lg";
}

/**
 * StarRating Component
 * Renders interactive or display-only star ratings
 */
const StarRating: React.FC<StarRatingProps> = ({
  value = 0,
  onChange,
  readOnly = false,
  size = "md",
}) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  // Size configurations
  const sizes = {
    sm: "16px",
    md: "20px",
    lg: "28px",
  };

  const fontSize = sizes[size];
  const displayValue = hoverValue !== null ? hoverValue : value;

  const styles = {
    container: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2px",
    },
    star: {
      cursor: readOnly ? "default" : "pointer",
      fontSize,
      transition: theme.transitions.fast,
      userSelect: "none" as const,
    },
    activeStar: {
      color: theme.colors.accent.warning,
    },
    inactiveStar: {
      color: theme.colors.neutral.lightGray,
    },
    ratingText: {
      marginLeft: theme.spacing.xs,
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral.mediumGray,
    },
  };

  const handleClick = (rating: number) => {
    if (!readOnly && onChange) {
      // Allow clearing by clicking same star
      onChange(rating === value ? 0 : rating);
    }
  };

  return (
    <div
      style={styles.container}
      onMouseLeave={() => setHoverValue(null)}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            ...styles.star,
            ...(star <= displayValue ? styles.activeStar : styles.inactiveStar),
          }}
          onClick={() => handleClick(star)}
          onMouseEnter={() => !readOnly && setHoverValue(star)}
          role={readOnly ? "img" : "button"}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
        >
          {star <= displayValue ? "★" : "☆"}
        </span>
      ))}
      {value > 0 && size === "md" && (
        <span style={styles.ratingText}>({value}/5)</span>
      )}
    </div>
  );
};

export default StarRating;
