import { useMemo, useState } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import Dashboard from './components/Dashboard';
import BatchEditBar from './components/BatchEditBar';
import { Book, BookInput, SortKey } from './types';

const seedBooks: Book[] = [
  {
    id: 'b-1',
    title: 'Atomic Habits',
    genres: ['Nonfiction', 'Productivity'],
    status: 'read',
    rating: 4.5,
    notes: 'Practical cues and stacking habits.',
    addedAt: '2025-10-02T10:00:00Z'
  },
  {
    id: 'b-2',
    title: 'Project Hail Mary',
    genres: ['Sci-Fi'],
    status: 'read',
    rating: 4.8,
    notes: 'Fast pacing; great for audio.',
    addedAt: '2025-11-12T09:00:00Z'
  },
  {
    id: 'b-3',
    title: 'Range',
    genres: ['Nonfiction'],
    status: 'want',
    rating: undefined,
    notes: 'Generalist thinking across domains.',
    addedAt: '2025-12-05T13:00:00Z'
  }
];

export default function App() {
  const [books, setBooks] = useState<Book[]>(seedBooks);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('addedAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editing, setEditing] = useState<Book | null>(null);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    const filteredBooks = books.filter((b) => {
      if (!term) return true;
      return (
        b.title.toLowerCase().includes(term) ||
        b.genres.some((g) => g.toLowerCase().includes(term))
      );
    });

    return filteredBooks.sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      if (sortKey === 'rating') {
        return ((a.rating ?? 0) - (b.rating ?? 0)) * dir;
      }
      if (sortKey === 'addedAt') {
        return (new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime()) * dir;
      }
      if (sortKey === 'status') {
        return a.status.localeCompare(b.status) * dir;
      }
      return a.title.localeCompare(b.title) * dir;
    });
  }, [books, search, sortKey, sortDir]);

  const addBook = (input: BookInput) => {
    const now = new Date().toISOString();
    const next: Book = {
      id: crypto.randomUUID(),
      ...input,
      addedAt: now,
      updatedAt: now
    };
    setBooks((prev) => [next, ...prev]);
  };

  const updateBook = (input: BookInput) => {
    if (!editing) return;
    const now = new Date().toISOString();
    setBooks((prev) =>
      prev.map((b) => (b.id === editing.id ? { ...b, ...input, updatedAt: now } : b))
    );
    setEditing(null);
  };

  const deleteBook = (id: string) => {
    const target = books.find((b) => b.id === id);
    const confirmed = window.confirm(
      `Delete "${target?.title ?? 'this book'}"? This cannot be undone.`
    );
    if (!confirmed) return;
    setBooks((prev) => prev.filter((b) => b.id !== id));
    setSelectedIds((prev) => prev.filter((sid) => sid !== id));
    if (editing?.id === id) setEditing(null);
  };

  const applyBatch = (data: { status?: Book['status']; rating?: number }) => {
    if (!selectedIds.length) return;
    const now = new Date().toISOString();
    setBooks((prev) =>
      prev.map((b) =>
        selectedIds.includes(b.id)
          ? {
              ...b,
              status: data.status ?? b.status,
              rating: data.rating ?? b.rating,
              updatedAt: now
            }
          : b
      )
    );
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((b) => b.id));
    }
  };

  const handleSortChange = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div className="app-shell">
      <div className="topbar">
        <div className="branding">
          <div className="brand-mark">BR</div>
          <div>
            <h1>Book Radar — Personal Library</h1>
            <p className="helper-text">
              Track what you read, what is next, and how your habits shift month to month.
            </p>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 16 }}>
        <Dashboard books={books} />
        {editing ? (
          <BookForm
            mode="edit"
            initial={editing}
            onSubmit={updateBook}
            onCancel={() => setEditing(null)}
          />
        ) : (
          <BookForm mode="add" onSubmit={addBook} />
        )}
      </div>

      {selectedIds.length > 0 && (
        <BatchEditBar
          selectedCount={selectedIds.length}
          onApply={applyBatch}
          onClearSelection={() => setSelectedIds([])}
        />
      )}

      <BookList
        books={filtered}
        search={search}
        sortKey={sortKey}
        sortDir={sortDir}
        selectedIds={selectedIds}
        onSearchChange={setSearch}
        onSortChange={handleSortChange}
        onToggle={toggleSelect}
        onToggleAll={toggleAll}
        onEdit={(book) => setEditing(book)}
        onDelete={deleteBook}
      />
    </div>
  );
}
