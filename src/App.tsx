/**
 * ============================================
 * MAIN APP COMPONENT
 * ============================================
 * 
 * Root component that provides context and routing.
 * Manages navigation between Books and Dashboard views.
 * 
 * ARCHITECTURE:
 * - BookProvider wraps the entire app for state management
 * - Simple client-side routing using React state
 * - Two main views: BookListPage and DashboardPage
 */

import React, { useState } from "react";
import { BookProvider } from "./context/BookContext";
import BookListPage from "./pages/BookListPage";
import DashboardPage from "./pages/DashboardPage";
import "./styles/global.css";

/**
 * Available page routes
 */
type Page = "books" | "dashboard";

/**
 * App Component
 * Root component that manages navigation and provides context
 */
const App: React.FC = () => {
  // Current page state for simple client-side routing
  const [currentPage, setCurrentPage] = useState<Page>("books");

  return (
    <BookProvider>
      {currentPage === "books" ? (
        <BookListPage onNavigateToDashboard={() => setCurrentPage("dashboard")} />
      ) : (
        <DashboardPage onNavigateToBooks={() => setCurrentPage("books")} />
      )}
    </BookProvider>
  );
};

export default App;
