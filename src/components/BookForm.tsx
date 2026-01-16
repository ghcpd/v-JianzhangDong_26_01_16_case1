import { useEffect, useState } from 'react';
import { BookInput, ReadingStatus } from '../types';

type BookFormProps = {
  mode: 'add' | 'edit';
  initial?: BookInput;
  onSubmit: (data: BookInput) => void;
  onCancel?: () => void;
};

const emptyForm: BookInput = {
  title: '',
  genres: [],
  status: 'want',
  rating: undefined,
  notes: ''
};

export default function BookForm({ mode, initial, onSubmit, onCancel }: BookFormProps) {
  const [title, setTitle] = useState(initial?.title ?? emptyForm.title);
  const [genres, setGenres] = useState(initial?.genres.join(', ') ?? '');
  const [status, setStatus] = useState<ReadingStatus>(initial?.status ?? 'want');
  const [rating, setRating] = useState<string>(
    initial?.rating !== undefined ? String(initial.rating) : ''
  );
  const [notes, setNotes] = useState(initial?.notes ?? '');

  useEffect(() => {
    if (!initial) return;
    setTitle(initial.title);
    setGenres(initial.genres.join(', '));
    setStatus(initial.status);
    setRating(initial.rating !== undefined ? String(initial.rating) : '');
    setNotes(initial.notes ?? '');
  }, [initial]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedRating = rating ? Number(rating) : undefined;
    const next: BookInput = {
      title: title.trim(),
      genres: genres
        .split(',')
        .map((g) => g.trim())
        .filter(Boolean),
      status,
      rating: parsedRating,
      notes: notes.trim()
    };
    onSubmit(next);
    if (mode === 'add') {
      setTitle('');
      setGenres('');
      setStatus('want');
      setRating('');
      setNotes('');
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2 className="section-title">{mode === 'add' ? 'Add a Book' : 'Edit Book'}</h2>
      <div className="form-grid">
        <label>
          Title
          <input
            required
            value={title}
            placeholder="e.g., The Pragmatic Programmer"
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label>
          Genre(s)
          <input
            value={genres}
            placeholder="Comma separated: Sci-Fi, Memoir"
            onChange={(e) => setGenres(e.target.value)}
          />
        </label>
        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value as ReadingStatus)}>
            <option value="read">Read</option>
            <option value="want">Want to Read</option>
          </select>
        </label>
        <label>
          Rating (1-5)
          <input
            type="number"
            min={1}
            max={5}
            step={0.5}
            value={rating}
            placeholder="Optional"
            onChange={(e) => setRating(e.target.value)}
          />
        </label>
      </div>
      <label style={{ marginTop: 10 }}>
        Notes
        <textarea
          value={notes}
          placeholder="Why you picked it, quotes, or takeaways"
          onChange={(e) => setNotes(e.target.value)}
        />
      </label>
      <div className="button-row">
        <button className="btn" type="submit">
          {mode === 'add' ? 'Add Book' : 'Save Changes'}
        </button>
        {onCancel && (
          <button className="btn ghost" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
