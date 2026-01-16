/**
 * ============================================
 * DASHBOARD PAGE
 * ============================================
 * 
 * Reading summary dashboard with statistics and charts.
 * Provides visual insights into reading habits.
 * 
 * FEATURES:
 * - Key statistics (total books, read count, want-to-read count, average rating)
 * - Genre distribution pie chart
 * - Monthly reading trends bar chart
 * - Recent activity feed
 * 
 * LAYOUT:
 * - Stats cards at the top in a responsive grid
 * - Charts in a two-column layout on desktop
 * - Stacked layout on mobile
 * 
 * CHARTS:
 * - Uses Recharts library for beautiful visualizations
 * - Soft blue color palette consistent with theme
 */

import React, { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useBooks } from "../context/BookContext";
import { theme } from "../styles/theme";
import Header from "../components/Header";
import StatCard from "../components/StatCard";

interface DashboardPageProps {
  /** Callback to navigate to books page */
  onNavigateToBooks: () => void;
}

/**
 * Color palette for charts
 * Uses a harmonious set of colors that complement the primary blue
 */
const CHART_COLORS = [
  "#4A90A4", // Primary blue
  "#6BA8BC", // Light blue
  "#3A7A8E", // Dark blue
  "#10B981", // Green
  "#F59E0B", // Yellow
  "#EF4444", // Red
  "#8B5CF6", // Purple
  "#EC4899", // Pink
  "#14B8A6", // Teal
  "#F97316", // Orange
];

/**
 * DashboardPage Component
 * Displays reading statistics and visualizations
 */
const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigateToBooks }) => {
  const { books, getDashboardStats } = useBooks();

  // Calculate dashboard statistics
  const stats = useMemo(() => getDashboardStats(), [getDashboardStats]);

  // Get recently added books (last 5)
  const recentBooks = useMemo(
    () =>
      [...books]
        .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
        .slice(0, 5),
    [books]
  );

  const styles = {
    page: {
      minHeight: "100vh",
      backgroundColor: theme.colors.neutral.background,
    },
    content: {
      maxWidth: "1400px",
      margin: "0 auto",
      padding: theme.spacing.lg,
    },
    pageTitle: {
      fontFamily: theme.typography.fontFamily.display,
      fontSize: theme.typography.fontSize["2xl"],
      color: theme.colors.neutral.black,
      marginBottom: theme.spacing.lg,
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: theme.spacing.lg,
      marginBottom: theme.spacing.xl,
    },
    chartsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
      gap: theme.spacing.lg,
      marginBottom: theme.spacing.xl,
    },
    chartCard: {
      backgroundColor: theme.colors.neutral.white,
      borderRadius: theme.borderRadius.lg,
      boxShadow: theme.shadows.sm,
      padding: theme.spacing.lg,
    },
    chartTitle: {
      fontFamily: theme.typography.fontFamily.display,
      fontSize: theme.typography.fontSize.lg,
      color: theme.colors.neutral.black,
      marginBottom: theme.spacing.md,
    },
    recentList: {
      listStyle: "none",
      padding: 0,
      margin: 0,
    },
    recentItem: {
      display: "flex",
      alignItems: "center",
      gap: theme.spacing.md,
      padding: theme.spacing.md,
      borderBottom: `1px solid ${theme.colors.neutral.lightGray}`,
    },
    recentIcon: {
      width: "40px",
      height: "40px",
      borderRadius: theme.borderRadius.md,
      backgroundColor: theme.colors.primary.light + "20",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
      flexShrink: 0,
    },
    recentContent: {
      flex: 1,
    },
    recentTitle: {
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.neutral.black,
      fontSize: theme.typography.fontSize.base,
    },
    recentMeta: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral.mediumGray,
    },
    recentStatus: {
      padding: "4px 8px",
      borderRadius: theme.borderRadius.full,
      fontSize: theme.typography.fontSize.xs,
      fontWeight: theme.typography.fontWeight.medium,
    },
    emptyState: {
      textAlign: "center" as const,
      padding: theme.spacing.xxl,
      color: theme.colors.neutral.mediumGray,
    },
  };

  /**
   * Custom tooltip for charts
   */
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            backgroundColor: theme.colors.neutral.white,
            padding: theme.spacing.sm,
            borderRadius: theme.borderRadius.md,
            boxShadow: theme.shadows.md,
            border: `1px solid ${theme.colors.neutral.lightGray}`,
          }}
        >
          <p style={{ margin: 0, fontWeight: theme.typography.fontWeight.medium }}>
            {label || payload[0].name}
          </p>
          <p style={{ margin: 0, color: theme.colors.primary.main }}>
            {payload[0].value} {payload[0].value === 1 ? "book" : "books"}
          </p>
        </div>
      );
    }
    return null;
  };

  /**
   * Format date for display
   */
  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div style={styles.page}>
      {/* Navigation Header */}
      <Header
        activeTab="dashboard"
        onTabChange={(tab) => {
          if (tab === "books") onNavigateToBooks();
        }}
      />

      <div style={styles.content}>
        <h1 style={styles.pageTitle}>📊 Reading Dashboard</h1>

        {/* Statistics Cards */}
        <div style={styles.statsGrid}>
          <StatCard
            label="Total Books"
            value={stats.totalBooks}
            icon="📚"
            color={theme.colors.primary.main}
            subtitle="In your collection"
          />
          <StatCard
            label="Books Read"
            value={stats.booksRead}
            icon="✓"
            color={theme.colors.accent.success}
            subtitle={`${stats.totalBooks > 0 ? Math.round((stats.booksRead / stats.totalBooks) * 100) : 0}% of collection`}
          />
          <StatCard
            label="Want to Read"
            value={stats.booksWantToRead}
            icon="📖"
            color={theme.colors.accent.info}
            subtitle="On your reading list"
          />
          <StatCard
            label="Average Rating"
            value={stats.averageRating > 0 ? `${stats.averageRating} ★` : "N/A"}
            icon="⭐"
            color={theme.colors.accent.warning}
            subtitle="Based on rated books"
          />
        </div>

        {/* Charts Section */}
        <div style={styles.chartsGrid}>
          {/* Genre Distribution Pie Chart */}
          <div style={styles.chartCard}>
            <h3 style={styles.chartTitle}>📊 Genre Distribution</h3>
            {stats.genreDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={stats.genreDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) =>
                      `${name} (${(percent * 100).toFixed(0)}%)`
                    }
                    labelLine={false}
                  >
                    {stats.genreDistribution.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={styles.emptyState}>
                <p>No genre data available yet</p>
              </div>
            )}
          </div>

          {/* Monthly Reading Trends Bar Chart */}
          <div style={styles.chartCard}>
            <h3 style={styles.chartTitle}>📈 Monthly Reading Trends</h3>
            {stats.monthlyReadingTrends.some((m) => m.count > 0) ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stats.monthlyReadingTrends}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={theme.colors.neutral.lightGray}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: theme.colors.neutral.mediumGray }}
                    axisLine={{ stroke: theme.colors.neutral.lightGray }}
                  />
                  <YAxis
                    tick={{ fill: theme.colors.neutral.mediumGray }}
                    axisLine={{ stroke: theme.colors.neutral.lightGray }}
                    allowDecimals={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey="count"
                    fill={theme.colors.primary.main}
                    radius={[4, 4, 0, 0]}
                    name="Books Read"
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={styles.emptyState}>
                <p>No reading data for the past 6 months</p>
                <p style={{ fontSize: theme.typography.fontSize.sm }}>
                  Start reading and mark books as completed!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>🕐 Recently Added</h3>
          {recentBooks.length > 0 ? (
            <ul style={styles.recentList}>
              {recentBooks.map((book) => (
                <li key={book.id} style={styles.recentItem}>
                  <div style={styles.recentIcon}>
                    {book.status === "read" ? "✓" : "📖"}
                  </div>
                  <div style={styles.recentContent}>
                    <div style={styles.recentTitle}>{book.title}</div>
                    <div style={styles.recentMeta}>
                      by {book.author} • Added {formatDate(book.dateAdded)}
                    </div>
                  </div>
                  <span
                    style={{
                      ...styles.recentStatus,
                      backgroundColor:
                        book.status === "read"
                          ? theme.colors.status.readBg
                          : theme.colors.status.wantToReadBg,
                      color:
                        book.status === "read"
                          ? theme.colors.status.read
                          : theme.colors.status.wantToRead,
                    }}
                  >
                    {book.status === "read" ? "Read" : "Want to Read"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div style={styles.emptyState}>
              <p>No books added yet</p>
            </div>
          )}
        </div>

        {/* Reading Goals / Tips Section */}
        <div style={{ ...styles.chartCard, marginTop: theme.spacing.lg }}>
          <h3 style={styles.chartTitle}>💡 Reading Tips</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: theme.spacing.md,
            }}
          >
            <div
              style={{
                padding: theme.spacing.md,
                backgroundColor: theme.colors.neutral.background,
                borderRadius: theme.borderRadius.md,
              }}
            >
              <div style={{ fontSize: "24px", marginBottom: theme.spacing.xs }}>
                🎯
              </div>
              <div style={{ fontWeight: theme.typography.fontWeight.medium }}>
                Set a Reading Goal
              </div>
              <div
                style={{
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.neutral.mediumGray,
                }}
              >
                Try to read at least one book per month to stay consistent.
              </div>
            </div>
            <div
              style={{
                padding: theme.spacing.md,
                backgroundColor: theme.colors.neutral.background,
                borderRadius: theme.borderRadius.md,
              }}
            >
              <div style={{ fontSize: "24px", marginBottom: theme.spacing.xs }}>
                📝
              </div>
              <div style={{ fontWeight: theme.typography.fontWeight.medium }}>
                Take Notes
              </div>
              <div
                style={{
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.neutral.mediumGray,
                }}
              >
                Record your thoughts and key takeaways from each book.
              </div>
            </div>
            <div
              style={{
                padding: theme.spacing.md,
                backgroundColor: theme.colors.neutral.background,
                borderRadius: theme.borderRadius.md,
              }}
            >
              <div style={{ fontSize: "24px", marginBottom: theme.spacing.xs }}>
                🌈
              </div>
              <div style={{ fontWeight: theme.typography.fontWeight.medium }}>
                Diversify Genres
              </div>
              <div
                style={{
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.neutral.mediumGray,
                }}
              >
                Explore different genres to broaden your reading horizons.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
