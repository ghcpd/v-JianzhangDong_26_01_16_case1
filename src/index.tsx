/**
 * ============================================
 * REACT APPLICATION ENTRY POINT
 * ============================================
 * 
 * This file is the main entry point for the React application.
 * It renders the App component into the DOM.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Get the root DOM element
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Failed to find the root element");
}

// Create React root and render the app
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
