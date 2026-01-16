import { useState } from 'react';
import { ReadingStatus } from '../types';

type BatchEditProps = {
  selectedCount: number;
  onApply: (data: { status?: ReadingStatus; rating?: number }) => void;
  onClearSelection: () => void;
};

export default function BatchEditBar({ selectedCount, onApply, onClearSelection }: BatchEditProps) {
  const [status, setStatus] = useState<ReadingStatus | ''>('');
  const [rating, setRating] = useState<string>('');

  const handleApply = () => {
    if (!status && !rating) return;
    onApply({ status: status || undefined, rating: rating ? Number(rating) : undefined });
  };

  return (
    <div className="batch-bar">
      <strong>{selectedCount} selected</strong>
      <select value={status} onChange={(e) => setStatus(e.target.value as ReadingStatus | '')}>
        <option value="">Status...</option>
        <option value="read">Mark as Read</option>
        <option value="want">Mark as Want</option>
      </select>
      <input
        type="number"
        min={1}
        max={5}
        step={0.5}
        placeholder="Set rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <div className="button-row" style={{ margin: 0 }}>
        <button className="btn" type="button" onClick={handleApply}>
          Apply to selected
        </button>
        <button className="btn ghost" type="button" onClick={onClearSelection}>
          Clear selection
        </button>
      </div>
    </div>
  );
}
