import { useMemo } from 'react';
import { Book } from '../types';

type DashboardProps = {
  books: Book[];
};

export default function Dashboard({ books }: DashboardProps) {
  const metrics = useMemo(() => {
    const total = books.length;
    const read = books.filter((b) => b.status === 'read');
    const want = books.filter((b) => b.status === 'want');
    const avgRating = read.length
      ? read.reduce((sum, b) => sum + (b.rating ?? 0), 0) / read.length
      : 0;
    return { total, readCount: read.length, wantCount: want.length, avgRating };
  }, [books]);

  const genreData = useMemo(() => {
    const counts = new Map<string, number>();
    books.forEach((b) => {
      b.genres.forEach((g) => counts.set(g, (counts.get(g) ?? 0) + 1));
    });
    const entries = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    const max = entries[0]?.[1] ?? 0;
    return { entries, max };
  }, [books]);

  const monthly = useMemo(() => {
    const map = new Map<string, number>();
    books
      .filter((b) => b.status === 'read')
      .forEach((b) => {
        const d = new Date(b.addedAt);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        map.set(key, (map.get(key) ?? 0) + 1);
      });
    const entries = Array.from(map.entries()).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    const max = entries[0]?.[1] ?? 0;
    return { entries, max };
  }, [books]);

  return (
    <div className="card">
      <h2 className="section-title">Reading Summary</h2>
      <div className="dashboard-grid">
        <div className="metric">
          <div className="label">Total Books</div>
          <div className="value">{metrics.total}</div>
        </div>
        <div className="metric">
          <div className="label">Read</div>
          <div className="value">{metrics.readCount}</div>
        </div>
        <div className="metric">
          <div className="label">Want to Read</div>
          <div className="value">{metrics.wantCount}</div>
        </div>
        <div className="metric">
          <div className="label">Average Rating</div>
          <div className="value">{metrics.avgRating.toFixed(2)}</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card" style={{ boxShadow: 'none', borderColor: 'transparent' }}>
          <h3 className="section-title">Genre Distribution</h3>
          {genreData.entries.length === 0 && <p className="small-note">No genres tracked yet.</p>}
          {genreData.entries.map(([genre, count]) => (
            <div key={genre} className="bar-row">
              <span style={{ minWidth: 90, fontWeight: 700 }}>{genre}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${(count / Math.max(genreData.max, 1)) * 100}%` }}
                />
              </div>
              <span className="small-note">{count}</span>
            </div>
          ))}
        </div>
        <div className="card" style={{ boxShadow: 'none', borderColor: 'transparent' }}>
          <h3 className="section-title">Monthly Reading Trend</h3>
          {monthly.entries.length === 0 && <p className="small-note">No completed books yet.</p>}
          {monthly.entries.map(([month, count]) => (
            <div key={month} className="bar-row">
              <span style={{ minWidth: 96, fontWeight: 700 }}>{month}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${(count / Math.max(monthly.max, 1)) * 100}%` }}
                />
              </div>
              <span className="small-note">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
