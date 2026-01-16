/**
 * Dashboard Component
 * 
 * Displays reading statistics and visualizations:
 * - Total books count
 * - Read vs Want to Read counts
 * - Average rating
 * - Genre distribution chart
 * - Monthly reading trends chart
 * 
 * Uses Recharts library for visualizations.
 */

import React, { useMemo } from 'react';
import { Book, DashboardStats, GenreData, MonthlyData } from '../types';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

interface DashboardProps {
  books: Book[];
}

// Color palette for charts
const COLORS = ['#6BA3D9', '#F39C12', '#27AE60', '#E74C3C', '#9B59B6', '#1ABC9C', '#E67E22', '#3498DB'];

const Dashboard: React.FC<DashboardProps> = ({ books }) => {
  /**
   * Calculate dashboard statistics
   */
  const stats: DashboardStats = useMemo(() => {
    const totalBooks = books.length;
    const booksRead = books.filter(b => b.status === 'Read').length;
    const booksToRead = books.filter(b => b.status === 'Want to Read').length;
    
    const ratedBooks = books.filter(b => b.rating);
    const averageRating = ratedBooks.length > 0
      ? ratedBooks.reduce((sum, b) => sum + (b.rating || 0), 0) / ratedBooks.length
      : 0;

    return { totalBooks, booksRead, booksToRead, averageRating };
  }, [books]);

  /**
   * Calculate genre distribution
   */
  const genreData: GenreData[] = useMemo(() => {
    const genreCount = new Map<string, number>();
    
    books.forEach(book => {
      book.genres.forEach(genre => {
        genreCount.set(genre, (genreCount.get(genre) || 0) + 1);
      });
    });

    return Array.from(genreCount.entries())
      .map(([genre, count]) => ({ genre, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8); // Top 8 genres
  }, [books]);

  /**
   * Calculate monthly reading trends (books added per month)
   */
  const monthlyData: MonthlyData[] = useMemo(() => {
    const monthCount = new Map<string, number>();
    
    books.forEach(book => {
      const date = new Date(book.dateAdded);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      monthCount.set(monthKey, (monthCount.get(monthKey) || 0) + 1);
    });

    return Array.from(monthCount.entries())
      .map(([month, count]) => ({ month, count }))
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-12); // Last 12 months
  }, [books]);

  /**
   * Format month for display
   */
  const formatMonth = (monthStr: string): string => {
    const [year, month] = monthStr.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
  };

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Reading Summary Dashboard</h2>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalBooks}</div>
            <div className="stat-label">Total Books</div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">✓</div>
          <div className="stat-content">
            <div className="stat-value">{stats.booksRead}</div>
            <div className="stat-label">Books Read</div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">📖</div>
          <div className="stat-content">
            <div className="stat-value">{stats.booksToRead}</div>
            <div className="stat-label">Want to Read</div>
          </div>
        </div>

        <div className="stat-card accent">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <div className="stat-value">{stats.averageRating.toFixed(1)}</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      {books.length > 0 && (
        <div className="charts-grid">
          {/* Genre Distribution */}
          {genreData.length > 0 && (
            <div className="chart-card">
              <h3 className="chart-title">Genre Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={genreData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.genre}: ${entry.count}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {genreData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Monthly Trends */}
          {monthlyData.length > 0 && (
            <div className="chart-card">
              <h3 className="chart-title">Monthly Reading Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECF0F1" />
                  <XAxis 
                    dataKey="month" 
                    tickFormatter={formatMonth}
                    stroke="#7F8C8D"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="#7F8C8D"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    labelFormatter={formatMonth}
                    contentStyle={{ 
                      background: 'white', 
                      border: '1px solid #E3F2FD',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="count" fill="#6BA3D9" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}

      {/* Empty State */}
      {books.length === 0 && (
        <div className="dashboard-empty">
          <p>Start adding books to see your reading statistics and trends!</p>
        </div>
      )}

      {/* Reading Insights */}
      {books.length > 0 && (
        <div className="insights-section">
          <h3 className="insights-title">Reading Insights</h3>
          <div className="insights-grid">
            <div className="insight-card">
              <div className="insight-label">Completion Rate</div>
              <div className="insight-value">
                {stats.totalBooks > 0 
                  ? `${((stats.booksRead / stats.totalBooks) * 100).toFixed(1)}%`
                  : '0%'}
              </div>
            </div>
            <div className="insight-card">
              <div className="insight-label">Most Popular Genre</div>
              <div className="insight-value">
                {genreData.length > 0 ? genreData[0].genre : 'N/A'}
              </div>
            </div>
            <div className="insight-card">
              <div className="insight-label">Rated Books</div>
              <div className="insight-value">
                {books.filter(b => b.rating).length} / {stats.totalBooks}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
