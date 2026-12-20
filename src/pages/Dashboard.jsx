import { Link } from 'react-router-dom';
import { Clock, ListOrdered, Ticket, Users } from 'lucide-react';
import StatCard from '../components/StatCard';
import QueueTable from '../components/QueueTable';
import { QUEUE_STATUSES, SHOP_INFO } from '../data/sampleQueue';
import { loadQueue } from '../services/queueStorage';

// Student Dashboard (Home)
// TODO: Connect dashboard summary values to live LocalStorage queue state instead of static sample reads.
export default function Dashboard() {
  const queue = loadQueue();

  // TODO: Compute dynamic queue statistics and update when queue changes.
  const currentlyServing = queue.find(
    (item) => item.status === QUEUE_STATUSES.SERVING
  );
  const waitingItems = queue.filter(
    (item) => item.status === QUEUE_STATUSES.WAITING
  );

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
          label="Total Sample Tokens"
          value={queue.length}
          icon={ListOrdered}
        />
        <StatCard label="Estimated Wait" value="-- mins" icon={Clock} />
      </div>

      <section className="card">
        <h2>Basic Queue Status</h2>
        <p>
          Showing initial sample entries. TODO: Implement live queue ordering
          and automatic refresh from LocalStorage.
        </p>
        <QueueTable items={queue.slice(0, 5)} showActions={false} />
      </section>
    </div>
  );
}
