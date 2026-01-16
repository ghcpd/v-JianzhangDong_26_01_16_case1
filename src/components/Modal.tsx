/**
 * ============================================
 * MODAL COMPONENT
 * ============================================
 * 
 * Reusable modal dialog for forms and confirmations.
 * Uses overlay backdrop with centered content panel.
 * 
 * STYLING:
 * - Backdrop: Semi-transparent dark overlay
 * - Content: White card with rounded corners
 * - Animation: Fade and scale in
 * - Max width: 500px (responsive on mobile)
 */

import React, { useEffect } from "react";
import { theme } from "../styles/theme";

interface ModalProps {
  /** Whether the modal is visible */
  isOpen: boolean;
  /** Callback to close the modal */
  onClose: () => void;
  /** Modal title */
  title: string;
  /** Modal content */
  children: React.ReactNode;
  /** Optional footer content (buttons) */
  footer?: React.ReactNode;
  /** Width of the modal */
  size?: "sm" | "md" | "lg";
}

/**
 * Modal Component
 * Renders a dialog overlay with customizable content
 */
const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = "md",
}) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Size configurations
  const sizes = {
    sm: "400px",
    md: "500px",
    lg: "700px",
  };

  const styles = {
    overlay: {
      position: "fixed" as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      padding: theme.spacing.md,
      animation: "fadeIn 200ms ease",
    },
    content: {
      backgroundColor: theme.colors.neutral.white,
      borderRadius: theme.borderRadius.lg,
      boxShadow: theme.shadows.xl,
      width: "100%",
      maxWidth: sizes[size],
      maxHeight: "90vh",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column" as const,
      animation: "scaleIn 200ms ease",
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: theme.spacing.lg,
      borderBottom: `1px solid ${theme.colors.neutral.lightGray}`,
    },
    title: {
      fontFamily: theme.typography.fontFamily.display,
      fontSize: theme.typography.fontSize["xl"],
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.neutral.black,
      margin: 0,
    },
    closeButton: {
      background: "none",
      border: "none",
      fontSize: "24px",
      color: theme.colors.neutral.mediumGray,
      cursor: "pointer",
      padding: theme.spacing.xs,
      borderRadius: theme.borderRadius.sm,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: theme.transitions.fast,
    },
    body: {
      padding: theme.spacing.lg,
      overflowY: "auto" as const,
      flex: 1,
    },
    footer: {
      display: "flex",
      justifyContent: "flex-end",
      gap: theme.spacing.sm,
      padding: theme.spacing.lg,
      borderTop: `1px solid ${theme.colors.neutral.lightGray}`,
      backgroundColor: theme.colors.neutral.background,
    },
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.content} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={styles.header}>
          <h2 style={styles.title}>{title}</h2>
          <button
            style={styles.closeButton}
            onClick={onClose}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme.colors.neutral.lightGray;
              e.currentTarget.style.color = theme.colors.neutral.darkGray;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = theme.colors.neutral.mediumGray;
            }}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Modal Body */}
        <div style={styles.body}>{children}</div>

        {/* Modal Footer (if provided) */}
        {footer && <div style={styles.footer}>{footer}</div>}
      </div>
    </div>
  );
};

export default Modal;
