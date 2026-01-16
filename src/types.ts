export type ReadingStatus = 'read' | 'want';

export type Book = {
  id: string;
  title: string;
  genres: string[];
  status: ReadingStatus;
  rating?: number;
  notes?: string;
  addedAt: string;
  updatedAt?: string;
};

export type BookInput = {
  title: string;
  genres: string[];
  status: ReadingStatus;
  rating?: number;
  notes?: string;
};

export type SortKey = 'title' | 'status' | 'rating' | 'addedAt';
