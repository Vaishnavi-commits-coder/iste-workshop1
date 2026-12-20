import QueueTable from '../components/QueueTable';
import { loadQueue } from '../services/queueStorage';

// Queue Status Page
// TODO: Implement FCFS ordering, exclude or separate completed tokens,
// add status filtering/search, and mask student details if required.
export default function QueueStatus() {
  const queue = loadQueue();

  return (
    <div>
      <h1>Queue Status</h1>
      <p>
        Current shop queue list. TODO: Order waiting tokens first-come,
        first-served and reflect real-time LocalStorage updates.
      </p>

      <QueueTable items={queue} showActions={false} />
    </div>
  );
}
