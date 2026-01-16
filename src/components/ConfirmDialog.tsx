/**
 * ============================================
 * CONFIRM DIALOG COMPONENT
 * ============================================
 * 
 * Confirmation modal for destructive actions.
 * Used primarily for delete confirmations.
 * 
 * STYLING:
 * - Danger themed with red accents
 * - Clear messaging about the action
 * - Prominent cancel button
 */

import React from "react";
import { theme } from "../styles/theme";
import Button from "./Button";
import Modal from "./Modal";

interface ConfirmDialogProps {
  /** Whether the dialog is visible */
  isOpen: boolean;
  /** Callback to close the dialog */
  onClose: () => void;
  /** Callback when user confirms */
  onConfirm: () => void;
  /** Dialog title */
  title: string;
  /** Dialog message */
  message: string;
  /** Text for confirm button */
  confirmText?: string;
  /** Text for cancel button */
  cancelText?: string;
  /** Variant of confirm button */
  variant?: "danger" | "primary";
}

/**
 * ConfirmDialog Component
 * Renders a confirmation modal with action buttons
 */
const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
}) => {
  const styles = {
    content: {
      textAlign: "center" as const,
      padding: theme.spacing.md,
    },
    icon: {
      fontSize: "48px",
      marginBottom: theme.spacing.md,
    },
    message: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral.darkGray,
      lineHeight: theme.typography.lineHeight.relaxed,
    },
  };

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            {cancelText}
          </Button>
          <Button variant={variant} onClick={handleConfirm}>
            {confirmText}
          </Button>
        </>
      }
    >
      <div style={styles.content}>
        <div style={styles.icon}>
          {variant === "danger" ? "⚠️" : "❓"}
        </div>
        <p style={styles.message}>{message}</p>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
