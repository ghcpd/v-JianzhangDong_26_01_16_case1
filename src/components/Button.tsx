/**
 * ============================================
 * BUTTON COMPONENT
 * ============================================
 * 
 * Reusable button component with multiple variants.
 * Follows the design system color palette.
 * 
 * VARIANTS:
 * - primary: Blue background, white text (main actions)
 * - secondary: White background, blue text (secondary actions)
 * - danger: Red background, white text (destructive actions)
 * - ghost: Transparent background, blue text (tertiary actions)
 * 
 * SIZES:
 * - sm: Small buttons for compact UIs
 * - md: Default size for most uses
 * - lg: Large buttons for primary CTAs
 */

import React from "react";
import { theme } from "../styles/theme";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant of the button */
  variant?: "primary" | "secondary" | "danger" | "ghost";
  /** Size of the button */
  size?: "sm" | "md" | "lg";
  /** Whether the button takes full width */
  fullWidth?: boolean;
  /** Loading state */
  isLoading?: boolean;
  /** Optional icon before text */
  icon?: React.ReactNode;
}

/**
 * Button Component
 * Renders a styled button with hover and active states
 */
const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  icon,
  disabled,
  style,
  ...props
}) => {
  // Size configurations
  const sizes = {
    sm: {
      padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
      fontSize: theme.typography.fontSize.sm,
      borderRadius: theme.borderRadius.sm,
    },
    md: {
      padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      fontSize: theme.typography.fontSize.base,
      borderRadius: theme.borderRadius.md,
    },
    lg: {
      padding: `${theme.spacing.md} ${theme.spacing.lg}`,
      fontSize: theme.typography.fontSize.lg,
      borderRadius: theme.borderRadius.md,
    },
  };

  // Variant color configurations
  const variants = {
    primary: {
      backgroundColor: theme.colors.primary.main,
      color: theme.colors.neutral.white,
      border: "none",
      hoverBg: theme.colors.primary.dark,
    },
    secondary: {
      backgroundColor: theme.colors.neutral.white,
      color: theme.colors.primary.main,
      border: `1px solid ${theme.colors.primary.main}`,
      hoverBg: theme.colors.neutral.background,
    },
    danger: {
      backgroundColor: theme.colors.accent.error,
      color: theme.colors.neutral.white,
      border: "none",
      hoverBg: "#DC2626",
    },
    ghost: {
      backgroundColor: "transparent",
      color: theme.colors.primary.main,
      border: "none",
      hoverBg: theme.colors.neutral.background,
    },
  };

  const currentVariant = variants[variant];
  const currentSize = sizes[size];

  const baseStyles: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.sm,
    fontFamily: theme.typography.fontFamily.primary,
    fontWeight: theme.typography.fontWeight.medium,
    cursor: disabled || isLoading ? "not-allowed" : "pointer",
    transition: theme.transitions.fast,
    opacity: disabled ? 0.6 : 1,
    width: fullWidth ? "100%" : "auto",
    ...currentSize,
    ...currentVariant,
    ...style,
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      style={{
        ...baseStyles,
        backgroundColor: isHovered && !disabled
          ? currentVariant.hoverBg
          : currentVariant.backgroundColor,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isLoading ? (
        <span style={{ animation: "spin 1s linear infinite" }}>⟳</span>
      ) : icon ? (
        <span>{icon}</span>
      ) : null}
      {children}
    </button>
  );
};

export default Button;
