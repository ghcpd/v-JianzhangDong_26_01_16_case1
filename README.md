# 📚 Book Collection Dashboard

A personal book collection and reading dashboard built with React.js and TypeScript. Track your books, record ratings and notes, and visualize your reading habits with beautiful charts.

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9.5-3178C6?logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📖 Overview

### Real-World Use Case

This application is designed for book enthusiasts who want to:
- **Track their reading journey** - Keep a digital record of all books read and books on the reading list
- **Rate and review books** - Record personal ratings (1-5 stars) and notes for each book
- **Organize by genre** - Categorize books across 16 different genres
- **Visualize reading habits** - View summaries, charts, and trends to understand reading patterns
- **Set reading goals** - Monitor monthly reading progress

### Key Features

| Feature | Description |
|---------|-------------|
| 📗 **Add Books** | Record title, author, genre(s), reading status, rating, and notes |
| ✏️ **Edit Books** | Update any book information with full form editing |
| 🗑️ **Delete Books** | Remove books with a confirmation prompt to prevent accidents |
| 📋 **View Collection** | Display books in table or card format with sorting and search |
| 📊 **Dashboard** | Visual charts showing genre distribution and reading trends |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Running the Application

#### Option 1: Double-click (Windows)
Simply double-click the `start.bat` file in the project root.

#### Option 2: Command Line
```bash
# Navigate to project directory
cd path/to/book-collection-dashboard

# Install dependencies (first time only)
npm install

# Start the development server
npm start
```

The application will automatically open in your default browser at **http://localhost:3000**.

---

## 🎨 Design System

### Color Palette

The application uses a **soft blue and white** color scheme for a calm, focused reading experience:

| Color | Hex Code | Usage |
|-------|----------|-------|
| **Primary Blue** | `#4A90A4` | Main actions, headers, navigation |
| **Primary Light** | `#6BA8BC` | Hover states, secondary elements |
| **Primary Dark** | `#3A7A8E` | Active states, emphasis |
| **White** | `#FFFFFF` | Cards, modals, content backgrounds |
| **Background** | `#F5F8FA` | Page background |
| **Success Green** | `#10B981` | Read status, positive actions |
| **Warning Yellow** | `#F59E0B` | Ratings, attention items |
| **Error Red** | `#EF4444` | Delete actions, errors |

### Typography

| Element | Font Family | Weight |
|---------|-------------|--------|
| **Headings** | Playfair Display | 600-700 |
| **Body Text** | Inter | 400-500 |
| **UI Elements** | Inter | 400-600 |

### Spacing Scale

Based on a **4px grid system**:
- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px
- `xxl`: 48px

---

## 📁 Project Structure

```
book-collection-dashboard/
├── public/
│   └── index.html          # HTML template with font imports
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── BookCard.tsx    # Card view for individual books
│   │   ├── BookForm.tsx    # Form for adding/editing books
│   │   ├── BookTable.tsx   # Table view for book list
│   │   ├── Button.tsx      # Reusable button component
│   │   ├── ConfirmDialog.tsx # Confirmation modal
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Modal.tsx       # Reusable modal component
│   │   ├── SearchFilterBar.tsx # Search and filter controls
│   │   ├── StarRating.tsx  # Interactive star rating
│   │   └── StatCard.tsx    # Statistics display card
│   ├── context/
│   │   └── BookContext.tsx # Global state management
│   ├── pages/
│   │   ├── BookListPage.tsx # Main book collection view
│   │   └── DashboardPage.tsx # Reading statistics dashboard
│   ├── styles/
│   │   ├── global.css      # Global CSS styles
│   │   └── theme.ts        # Design tokens and theme
│   ├── types/
│   │   └── index.ts        # TypeScript type definitions
│   ├── App.tsx             # Main application component
│   └── index.tsx           # React entry point
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
├── start.bat               # Windows startup script
└── README.md               # This file
```

---

## ✨ Feature Details

### 1. Add a Book

**Location:** Click the "Add Book" button in the header

**Fields:**
- **Title** (required) - The book's title
- **Author** (required) - The author's name
- **Genres** (required) - Select one or more from 16 categories
- **Status** (required) - "Read" or "Want to Read"
- **Rating** (for read books) - 1-5 stars
- **Date Completed** (for read books) - When you finished reading
- **Notes** (optional) - Your thoughts and takeaways

**Implementation:** Uses a modal form with validation. Data persists to localStorage.

### 2. Edit Book Details

**Location:** Click the "Edit" button on any book card or table row

**Features:**
- All fields can be updated
- Form pre-populates with existing data
- Validation ensures required fields are filled
- **Batch Updates:** Select multiple books and update their status at once

**Implementation:** Opens the same form component with initial data. Batch operations use a separate modal.

### 3. Delete a Book

**Location:** Click the "Delete" (🗑️) button on any book

**Features:**
- Confirmation dialog prevents accidental deletion
- Shows the book title in the confirmation message
- Deletion is immediate after confirmation

**Implementation:** Uses a ConfirmDialog component with danger styling.

### 4. View Book List

**Location:** Main "My Books" page

**Features:**
- **Card View:** Visual cards with book details, great for browsing
- **Table View:** Dense list format for quick scanning
- **Search:** Filter by title or author name
- **Filter by Status:** Show all, read, or want-to-read books
- **Filter by Genre:** Focus on specific categories
- **Sorting:** Sort by title, author, rating, or date added

**Implementation:** Uses React state for filters with memoized filtering/sorting.

### 5. Reading Summary Dashboard

**Location:** Click "Dashboard" in the navigation

**Statistics Displayed:**
- **Total Books:** Complete collection count
- **Books Read:** Count and percentage of read books
- **Want to Read:** Books on the reading list
- **Average Rating:** Mean rating of all rated books

**Charts:**
- **Genre Distribution:** Pie chart showing reading preferences
- **Monthly Trends:** Bar chart of books completed per month (last 6 months)

**Additional:**
- Recent activity feed showing latest additions
- Reading tips and suggestions

**Implementation:** Uses Recharts library for visualizations.

---

## 🛠️ Technical Details

### State Management

The application uses React Context API (`BookContext`) for global state:
- All book data stored in context
- CRUD operations exposed as context methods
- Automatic persistence to localStorage
- Memoized filtering and statistics calculations

### Data Persistence

Books are saved to `localStorage` with the key `book-collection-data`. The app initializes with sample data on first load.

### Responsive Design

- **Desktop:** Multi-column card grid, full table view
- **Tablet:** Adaptive grid, scrollable table
- **Mobile:** Single column layout, stacked controls

### Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI framework |
| react-dom | ^18.2.0 | React DOM rendering |
| typescript | ^4.9.5 | Type safety |
| recharts | ^2.10.3 | Charts and visualizations |
| uuid | ^9.0.1 | Unique ID generation |
| react-scripts | 5.0.1 | Build tooling (Create React App) |

---

## 🧪 Testing the Application

### Manual Test Scenarios

1. **Add Book Flow**
   - Click "Add Book"
   - Fill in title and author
   - Select at least one genre
   - Choose reading status
   - If "Read", add rating and completion date
   - Submit and verify book appears in list

2. **Edit Book Flow**
   - Click edit on any book
   - Modify some fields
   - Save and verify changes persist

3. **Delete Book Flow**
   - Click delete on any book
   - Confirm in the dialog
   - Verify book is removed

4. **Search and Filter**
   - Type in search box
   - Verify matching books shown
   - Change status filter
   - Change genre filter
   - Clear filters and verify

5. **Dashboard**
   - Navigate to dashboard
   - Verify statistics are accurate
   - Check charts render correctly

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

---

## 📞 Support

If you encounter any issues:
1. Check that Node.js is properly installed
2. Delete `node_modules` and run `npm install` again
3. Clear browser localStorage if data seems corrupted

---

**Happy Reading! 📚✨**
