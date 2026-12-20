import { useState } from 'react';
import { CheckCircle, ListOrdered, Ticket, Users } from 'lucide-react';
import StatCard from '../components/StatCard';
import QueueTable from '../components/QueueTable';
import { loadQueue, resetQueueStorage } from '../services/queueStorage';

// Admin Dashboard Page
// TODO: Compute statistics dynamically, implement real status transitions,
// enforce single Currently Serving token rule, and persist updates to LocalStorage.
export default function AdminDashboard() {
  const [queue] = useState(() => loadQueue());
  const [adminNotice, setAdminNotice] = useState('');

  // Placeholder stats (intentionally static/incomplete for starter project).
  // TODO: Replace placeholder statistics with dynamic calculations from queue state.
  const totalTokens = queue.length;
  const waitingTokens = '--';
  const currentlyServingToken = '--';
  const completedTokens = '--';

  const handleCallNext = () => {
    // TODO: Complete current serving token (if any) and move oldest Waiting token to Currently Serving.
    console.log('TODO: Implement Call Next Token action');
    setAdminNotice('TODO: "Call Next Token" action is not implemented yet.');
  };

  const handleServeToken = (tokenId) => {
    // TODO: Ensure only one token is Currently Serving at a time and save to LocalStorage.
    console.log('TODO: Mark token as Currently Serving:', tokenId);
    setAdminNotice(
      `TODO: Update token (${tokenId}) to Currently Serving and persist to LocalStorage.`
    );
  };

  const handleCompleteToken = (tokenId) => {
    // TODO: Mark token as Completed, remove from active waiting queue, and save to LocalStorage.
    console.log('TODO: Mark token as Completed:', tokenId);
    setAdminNotice(
      `TODO: Update token (${tokenId}) to Completed and persist to LocalStorage.`
    );
  };

  const handleResetQueue = () => {
    resetQueueStorage();
    setAdminNotice('TODO: Implement queue reset in LocalStorage.');
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Manage stationery shop tokens and queue progression.</p>

      {adminNotice && <div className="notice">{adminNotice}</div>}

      <div className="stats-row">
        <StatCard label="Total Tokens" value={totalTokens} icon={ListOrdered} />
        <StatCard label="Waiting Tokens" value={waitingTokens} icon={Users} />
        <StatCard
          label="Currently Serving"
          value={currentlyServingToken}
          icon={Ticket}
        />
        <StatCard
          label="Completed Tokens"
          value={completedTokens}
          icon={CheckCircle}
        />
      </div>

      <div className="actions-bar">
        <button type="button" onClick={handleCallNext}>
          Call Next Token
        </button>
        <button type="button" onClick={handleResetQueue}>
          Reset Sample Queue
        </button>
      </div>

      <section>
        <h2>Queue Management Table</h2>
        <QueueTable
          items={queue}
          showActions={true}
          onServeToken={handleServeToken}
          onCompleteToken={handleCompleteToken}
        />
      </section>
    </div>
  );
}
