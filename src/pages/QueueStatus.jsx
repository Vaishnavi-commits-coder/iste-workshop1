import { useEffect, useMemo, useState } from 'react';
import QueueTable from '../components/QueueTable';
import { QUEUE_STATUSES } from '../data/sampleQueue';
import { loadQueue, QUEUE_STORAGE_KEY } from '../services/queueStorage';

function getTimeValue(item) {
  const ts = Date.parse(item?.createdAt || '');
  return Number.isFinite(ts) ? ts : Number.MAX_SAFE_INTEGER;
}

function getStatusRank(status) {
  if (status === QUEUE_STATUSES.SERVING) return 0;
  if (status === QUEUE_STATUSES.WAITING) return 1;
  return 2;
}

export default function QueueStatus() {
  const [queue, setQueue] = useState(() => loadQueue());
  const [statusFilter, setStatusFilter] = useState('ACTIVE');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const refreshQueue = () => setQueue(loadQueue());

    const handleStorage = (event) => {
      if (!event.key || event.key === QUEUE_STORAGE_KEY) {
        refreshQueue();
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', refreshQueue);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', refreshQueue);
    };
  }, []);

  const filteredQueue = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return [...queue]
      .filter((item) => {
        if (statusFilter === 'ACTIVE') {
          return item.status !== QUEUE_STATUSES.COMPLETED;
        }
        if (statusFilter !== 'ALL') {
          return item.status === statusFilter;
        }
        return true;
      })
      .filter((item) => {
        if (!query) return true;
        return [
          item.tokenNumber,
          item.studentName,
          item.studentId,
          item.department,
          item.serviceRequired,
          item.serviceRequested,
          item.service,
        ]
          .filter(Boolean)
          .some((val) => String(val).toLowerCase().includes(query));
      })
      .sort((a, b) => {
        const rankDiff = getStatusRank(a.status) - getStatusRank(b.status);
        if (rankDiff !== 0) return rankDiff;

        // First-come, first-served by request timestamp, then token number
        const timeDiff = getTimeValue(a) - getTimeValue(b);
        if (timeDiff !== 0) return timeDiff;

        return String(a.tokenNumber || '').localeCompare(
          String(b.tokenNumber || '')
        );
      });
  }, [queue, statusFilter, searchQuery]);

  const completedCount = queue.filter(
    (item) => item.status === QUEUE_STATUSES.COMPLETED
  ).length;

  return (
    <div>
      <h1>Queue Status</h1>
      <p>
        Live queue ordered first-come, first-served (Serving first, then Waiting
        by request time).
      </p>

      <div className="actions-bar">
        <input
          type="search"
          placeholder="Search token, name, ID, or service..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search queue"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="ACTIVE">Active (Serving & Waiting)</option>
          <option value={QUEUE_STATUSES.SERVING}>Serving</option>
          <option value={QUEUE_STATUSES.WAITING}>Waiting</option>
          <option value={QUEUE_STATUSES.COMPLETED}>
            Completed ({completedCount})
          </option>
          <option value="ALL">All Tokens</option>
        </select>
      </div>

      {filteredQueue.length > 0 ? (
        <QueueTable items={filteredQueue} showActions={false} />
      ) : (
        <div className="notice">No tokens match the current filter.</div>
      )}
    </div>
  );
}
