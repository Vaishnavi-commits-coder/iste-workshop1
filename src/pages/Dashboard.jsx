import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ListOrdered, Ticket, Users } from 'lucide-react';
import StatCard from '../components/StatCard';
import QueueTable from '../components/QueueTable';
import { QUEUE_STATUSES, SHOP_INFO } from '../data/sampleQueue';
import { loadQueue, QUEUE_STORAGE_KEY } from '../services/queueStorage';

const AVG_MINUTES_PER_STUDENT = 5;

function getStatusRank(status) {
  if (status === QUEUE_STATUSES.SERVING) return 0;
  if (status === QUEUE_STATUSES.WAITING) return 1;
  return 2;
}

export default function Dashboard() {
  const [queue, setQueue] = useState(() => loadQueue());

  useEffect(() => {
    const refreshQueue = () => setQueue(loadQueue());

    // Refresh when another tab/window updates LocalStorage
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

  const currentlyServing = queue.find(
    (item) => item.status === QUEUE_STATUSES.SERVING
  );
  const waitingItems = queue.filter(
    (item) => item.status === QUEUE_STATUSES.WAITING
  );
  const estimatedWaitMins = waitingItems.length * AVG_MINUTES_PER_STUDENT;

  const orderedQueue = [...queue].sort((a, b) => {
    const rankDiff = getStatusRank(a.status) - getStatusRank(b.status);
    if (rankDiff !== 0) return rankDiff;
    return String(a.tokenNumber || '').localeCompare(String(b.tokenNumber || ''));
  });

  return (
    <div>
      <h1>{SHOP_INFO.name}</h1>
      <p>
        {SHOP_INFO.location} | {SHOP_INFO.hours}
      </p>

      <div className="actions-bar">
        <Link className="button-link" to="/generate">
          Generate Token
        </Link>
        <Link className="button-link" to="/my-token">
          View My Token
        </Link>
        <Link className="button-link" to="/queue">
          Full Queue Status
        </Link>
      </div>

      <div className="stats-row">
        <StatCard
          label="Currently Serving"
          value={currentlyServing ? currentlyServing.tokenNumber : 'None'}
          icon={Ticket}
        />
        <StatCard
          label="Students Waiting"
          value={waitingItems.length}
          icon={Users}
        />
        <StatCard
          label="Total Tokens"
          value={queue.length}
          icon={ListOrdered}
        />
        <StatCard
          label="Estimated Wait"
          value={`${estimatedWaitMins} mins`}
          icon={Clock}
        />
      </div>

      <section className="card">
        <h2>Live Queue Preview</h2>
        <p>
          Showing the next active entries in priority order (Serving first,
          then Waiting).
        </p>
        <QueueTable items={orderedQueue.slice(0, 5)} showActions={false} />
      </section>
    </div>
  );
}
