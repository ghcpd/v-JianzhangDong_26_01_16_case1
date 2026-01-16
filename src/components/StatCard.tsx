/**
 * ============================================
 * STAT CARD COMPONENT
 * ============================================
 * 
 * Displays a single statistic with label and value.
 * Used in the dashboard for key metrics.
 * 
 * STYLING:
 * - White card with optional accent color
 * - Large value with smaller label
 * - Icon support for visual context
 */

import React from "react";
import { theme } from "../styles/theme";

interface StatCardProps {
  /** Label describing the stat */
  label: string;
  /** Numeric or string value */
  value: string | number;
  /** Optional icon */
  icon?: string;
  /** Optional accent color */
  color?: string;
  /** Optional subtitle */
  subtitle?: string;
}

/**
 * StatCard Component
 * Renders a dashboard statistics card
 */
const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  color = theme.colors.primary.main,
  subtitle,
}) => {
  const styles = {
    card: {
      backgroundColor: theme.colors.neutral.white,
      borderRadius: theme.borderRadius.lg,
      boxShadow: theme.shadows.sm,
      padding: theme.spacing.lg,
      display: "flex",
      alignItems: "flex-start",
      gap: theme.spacing.md,
      transition: theme.transitions.normal,
    },
    iconWrapper: {
      width: "48px",
      height: "48px",
      borderRadius: theme.borderRadius.md,
      backgroundColor: `${color}15`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "24px",
      flexShrink: 0,
    },
    content: {
      flex: 1,
    },
    label: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral.mediumGray,
      marginBottom: theme.spacing.xs,
      textTransform: "uppercase" as const,
      letterSpacing: "0.5px",
    },
    value: {
      fontFamily: theme.typography.fontFamily.display,
      fontSize: theme.typography.fontSize["3xl"],
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.neutral.black,
      lineHeight: 1,
    },
    subtitle: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral.mediumGray,
      marginTop: theme.spacing.xs,
    },
  };

  return (
    <div 
      style={styles.card}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = theme.shadows.md;
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = theme.shadows.sm;
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {icon && (
        <div style={styles.iconWrapper}>
          {icon}
        </div>
      )}
      <div style={styles.content}>
        <div style={styles.label}>{label}</div>
        <div style={styles.value}>{value}</div>
        {subtitle && <div style={styles.subtitle}>{subtitle}</div>}
      </div>
    </div>
  );
};

export default StatCard;
