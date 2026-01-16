/**
 * ============================================
 * HEADER COMPONENT
 * ============================================
 * 
 * Top navigation bar with app title and navigation tabs.
 * Uses soft blue primary color for branding.
 * 
 * STYLING:
 * - Background: Primary blue (#4A90A4)
 * - Text: White for contrast
 * - Height: 64px
 * - Shadow: Subtle bottom shadow for depth
 */

import React from "react";
import { theme } from "../styles/theme";

interface HeaderProps {
  /** Current active tab */
  activeTab: "books" | "dashboard";
  /** Callback when tab changes */
  onTabChange: (tab: "books" | "dashboard") => void;
}

/**
 * Header Component
 * Provides navigation between Books list and Dashboard views
 */
const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  const styles = {
    header: {
      backgroundColor: theme.colors.primary.main,
      padding: `0 ${theme.spacing.lg}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "64px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      position: "sticky" as const,
      top: 0,
      zIndex: 100,
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: theme.spacing.sm,
    },
    logoIcon: {
      fontSize: "28px",
    },
    logoText: {
      fontFamily: theme.typography.fontFamily.display,
      fontSize: theme.typography.fontSize["xl"],
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.neutral.white,
      margin: 0,
    },
    nav: {
      display: "flex",
      gap: theme.spacing.sm,
    },
    navButton: {
      padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
      border: "none",
      borderRadius: theme.borderRadius.md,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.medium,
      cursor: "pointer",
      transition: theme.transitions.fast,
      backgroundColor: "transparent",
      color: "rgba(255, 255, 255, 0.8)",
    },
    navButtonActive: {
      backgroundColor: "rgba(255, 255, 255, 0.2)",
      color: theme.colors.neutral.white,
    },
  };

  return (
    <header style={styles.header}>
      {/* Logo and app title */}
      <div style={styles.logo}>
        <span style={styles.logoIcon}>📚</span>
        <h1 style={styles.logoText}>BookShelf</h1>
      </div>

      {/* Navigation tabs */}
      <nav style={styles.nav}>
        <button
          style={{
            ...styles.navButton,
            ...(activeTab === "books" ? styles.navButtonActive : {}),
          }}
          onClick={() => onTabChange("books")}
          onMouseEnter={(e) => {
            if (activeTab !== "books") {
              e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
            }
          }}
          onMouseLeave={(e) => {
            if (activeTab !== "books") {
              e.currentTarget.style.backgroundColor = "transparent";
            }
          }}
        >
          📖 My Books
        </button>
        <button
          style={{
            ...styles.navButton,
            ...(activeTab === "dashboard" ? styles.navButtonActive : {}),
          }}
          onClick={() => onTabChange("dashboard")}
          onMouseEnter={(e) => {
            if (activeTab !== "dashboard") {
              e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
            }
          }}
          onMouseLeave={(e) => {
            if (activeTab !== "dashboard") {
              e.currentTarget.style.backgroundColor = "transparent";
            }
          }}
        >
          📊 Dashboard
        </button>
      </nav>
    </header>
  );
};

export default Header;
