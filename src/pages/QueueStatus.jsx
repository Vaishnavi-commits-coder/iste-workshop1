import { useEffect, useState } from 'react';
import { Clock, Ticket, Users } from 'lucide-react';
import QueueTable from '../components/QueueTable';
import StatCard from '../components/StatCard';
import { QUEUE_STATUSES } from '../data/sampleQueue';
import { QUEUE_STORAGE_KEY, loadQueue } from '../services/queueStorage';
import {
  computeEstimatedWaitMap,
  formatDuration,
  sortQueueFCFS,
} from '../utils/queueUtils';

const FILTER_OPTIONS = [
  { value: 'ACTIVE', label: 'Active (Serving & Waiting)' },
  { value: QUEUE_STATUSES.WAITING, label: 'Waiting Only' },
  { value: QUEUE_STATUSES.SERVING, label: 'Currently Serving' },
  { value: QUEUE_STATUSES.COMPLETED, label: 'Completed' },
  { value: 'ALL', label: 'All Tokens' },
];

// Queue Status Page
export default function QueueStatus() {
  const [queue, setQueue] = useState(() => loadQueue());
  const [statusFilter, setStatusFilter] = useState('ACTIVE');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const refreshQueue = () => {
      setQueue(loadQueue());
    };

    const handleStorageChange = (event) => {
      if (!event.key || event.key === QUEUE_STORAGE_KEY) {
        refreshQueue();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('focus', refreshQueue);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', refreshQueue);
    };
  }, []);

  const orderedQueue = sortQueueFCFS(queue);
  const { waitById, totalActiveWaitSeconds } = computeEstimatedWaitMap(queue);

  const currentlyServingItem = orderedQueue.find(
    (item) => item.status === QUEUE_STATUSES.SERVING
  );
  const waitingCount = orderedQueue.filter(
    (item) => item.status === QUEUE_STATUSES.WAITING
  ).length;
  const completedCount = orderedQueue.filter(
    (item) => item.status === QUEUE_STATUSES.COMPLETED
  ).length;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredQueue = orderedQueue.filter((item) => {
    const matchesStatus =
      statusFilter === 'ALL'
        ? true
        : statusFilter === 'ACTIVE'
          ? item.status !== QUEUE_STATUSES.COMPLETED
          : item.status === statusFilter;

    if (!matchesStatus) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return [
      item.tokenNumber,
      item.department,
      item.serviceType,
      item.serviceRequired,
      item.serviceRequested,
      item.service,
    ]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(normalizedQuery));
  });

  const emptyMessage = normalizedQuery
    ? `No queue entries match "${searchQuery}".`
    : statusFilter === 'ACTIVE'
      ? 'No active tokens in the queue right now.'
      : 'No tokens found for the selected status filter.';

  return (
    <div>
      <h1>Queue Status</h1>
      <p>
        Live shop queue ordered first-come, first-served with estimated wait
        times based on preceding requests.
      </p>

      <div className="stats-row">
        <StatCard
          label="Currently Serving"
          value={currentlyServingItem ? currentlyServingItem.tokenNumber : 'None'}
          icon={Ticket}
        />
        <StatCard label="Waiting" value={waitingCount} icon={Users} />
        <StatCard
          label="Total Queue Time"
          value={
            totalActiveWaitSeconds > 0
              ? formatDuration(totalActiveWaitSeconds)
              : '0 secs'
          }
          icon={Clock}
        />
      </div>

      <div className="queue-controls">
        <input
          type="search"
          aria-label="Search queue by token, department, or service"
          placeholder="Search token #, department, or service..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          aria-label="Filter queue by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {FILTER_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {statusFilter === 'ACTIVE' && completedCount > 0 && (
        <p className="queue-hint">
          Showing active queue only ({completedCount} completed token
          {completedCount === 1 ? '' : 's'} hidden). Use the filter to view
          completed tokens.
        </p>
      )}

      <QueueTable
        items={filteredQueue}
        showActions={false}
        maskStudentDetails={true}
        estimatedWaitById={waitById}
        emptyMessage={emptyMessage}
      />
    </div>
  );
}
