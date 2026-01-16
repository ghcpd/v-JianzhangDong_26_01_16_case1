import { Book, SortKey } from '../types';

const headers: { key: SortKey; label: string }[] = [
  { key: 'title', label: 'Title' },
  { key: 'status', label: 'Status' },
  { key: 'rating', label: 'Rating' },
  { key: 'addedAt', label: 'Added' }
];

type BookListProps = {
  books: Book[];
  search: string;
  sortKey: SortKey;
  sortDir: 'asc' | 'desc';
  selectedIds: string[];
  onSearchChange: (value: string) => void;
  onSortChange: (key: SortKey) => void;
  onToggle: (id: string) => void;
  onToggleAll: () => void;
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
};

export default function BookList({
  books,
  search,
  sortKey,
  sortDir,
  selectedIds,
  onSearchChange,
  onSortChange,
  onToggle,
  onToggleAll,
  onEdit,
  onDelete
}: BookListProps) {
  return (
    <div className="card">
      <div className="filters">
        <div className="search-box">
          <span>🔍</span>
          <input
            value={search}
            placeholder="Search by title or genre"
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="badge">{books.length} result(s)</div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                aria-label="Select all"
                checked={selectedIds.length === books.length && books.length > 0}
                onChange={onToggleAll}
              />
            </th>
            {headers.map((h) => (
              <th key={h.key}>
                <button onClick={() => onSortChange(h.key)}>
                  {h.label} {sortKey === h.key ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </button>
              </th>
            ))}
            <th>Genres</th>
            <th>Notes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedIds.includes(book.id)}
                  onChange={() => onToggle(book.id)}
                />
              </td>
              <td>{book.title}</td>
              <td>
                <span className="status-pill">
                  {book.status === 'read' ? 'Read' : 'Want to Read'}
                </span>
              </td>
              <td>{book.rating !== undefined ? book.rating.toFixed(1) : '—'}</td>
              <td>{new Date(book.addedAt).toLocaleDateString()}</td>
              <td>
                {book.genres.length ? (
                  book.genres.map((g) => (
                    <span key={g} className="tag">
                      {g}
                    </span>
                  ))
                ) : (
                  <span className="small-note">No genre</span>
                )}
              </td>
              <td>
                {book.notes ? book.notes.slice(0, 60) + (book.notes.length > 60 ? '…' : '') : (
                  <span className="small-note">—</span>
                )}
              </td>
              <td>
                <div className="table-actions">
                  <button className="btn ghost" onClick={() => onEdit(book)}>
                    Edit
                  </button>
                  <button
                    className="btn"
                    style={{ background: '#ff6b6b', boxShadow: 'none' }}
                    onClick={() => onDelete(book.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {books.length === 0 && (
            <tr>
              <td colSpan={8} className="small-note" style={{ padding: 20, textAlign: 'center' }}>
                No books yet. Add your first title to get started.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
