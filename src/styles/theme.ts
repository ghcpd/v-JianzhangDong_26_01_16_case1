/**
 * ============================================
 * THEME AND DESIGN TOKENS
 * ============================================
 * 
 * This file contains all design tokens including colors, 
 * spacing, typography, shadows, and other visual constants.
 * 
 * COLOR PALETTE DOCUMENTATION:
 * ----------------------------
 * Primary Colors: Soft blue palette for a calm, focused reading experience
 * - Primary: #4A90A4 (Soft Blue) - Main actions, headers, key elements
 * - Primary Light: #6BA8BC - Hover states, secondary elements
 * - Primary Dark: #3A7A8E - Active states, emphasis
 * 
 * Neutral Colors: Clean whites and grays for content areas
 * - White: #FFFFFF - Cards, modals, content backgrounds
 * - Background: #F5F8FA - Page background, subtle contrast
 * - Light Gray: #E8EEF2 - Borders, dividers
 * - Medium Gray: #94A3B8 - Secondary text, icons
 * - Dark Gray: #334155 - Primary text
 * 
 * Accent Colors: Status indicators and ratings
 * - Success: #10B981 - Completed status, positive actions
 * - Warning: #F59E0B - Ratings, attention items
 * - Error: #EF4444 - Delete actions, errors
 * - Info: #3B82F6 - Information, links
 * 
 * SPACING SYSTEM:
 * ---------------
 * Based on 4px grid system for consistent alignment
 * xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, xxl: 48px
 * 
 * TYPOGRAPHY:
 * -----------
 * Font Family: Inter (sans-serif) for body, Playfair Display for headings
 * Scale: 12px, 14px, 16px, 18px, 20px, 24px, 32px, 40px
 * 
 * SHADOWS:
 * --------
 * Soft shadows for depth without harshness
 * sm: Subtle lift for cards
 * md: Modal dialogs, dropdowns
 * lg: Prominent elements, hover states
 * 
 * BORDER RADIUS:
 * --------------
 * Consistent rounded corners for modern feel
 * sm: 4px, md: 8px, lg: 12px, xl: 16px, full: 9999px
 */

export const theme = {
  colors: {
    // Primary palette - Soft blue tones
    primary: {
      main: "#4A90A4",
      light: "#6BA8BC",
      dark: "#3A7A8E",
      contrast: "#FFFFFF",
    },
    
    // Neutral colors - Clean whites and grays
    neutral: {
      white: "#FFFFFF",
      background: "#F5F8FA",
      lightGray: "#E8EEF2",
      mediumGray: "#94A3B8",
      darkGray: "#334155",
      black: "#1E293B",
    },
    
    // Accent colors - Status and actions
    accent: {
      success: "#10B981",
      successLight: "#D1FAE5",
      warning: "#F59E0B",
      warningLight: "#FEF3C7",
      error: "#EF4444",
      errorLight: "#FEE2E2",
      info: "#3B82F6",
      infoLight: "#DBEAFE",
    },
    
    // Status-specific colors for reading status
    status: {
      read: "#10B981",
      readBg: "#D1FAE5",
      wantToRead: "#3B82F6",
      wantToReadBg: "#DBEAFE",
    },
  },
  
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    xxl: "48px",
  },
  
  typography: {
    fontFamily: {
      primary: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      display: "'Playfair Display', Georgia, serif",
    },
    fontSize: {
      xs: "12px",
      sm: "14px",
      base: "16px",
      lg: "18px",
      xl: "20px",
      "2xl": "24px",
      "3xl": "32px",
      "4xl": "40px",
    },
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  
  shadows: {
    sm: "0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04)",
    md: "0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.05)",
    lg: "0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)",
    xl: "0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)",
  },
  
  borderRadius: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    full: "9999px",
  },
  
  transitions: {
    fast: "150ms ease",
    normal: "250ms ease",
    slow: "350ms ease",
  },
  
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
  },
};

export type Theme = typeof theme;
