import { useState } from 'react';
import { CheckCircle, ListOrdered, Ticket, Users } from 'lucide-react';
import StatCard from '../components/StatCard';
import QueueTable from '../components/QueueTable';
import { QUEUE_STATUSES } from '../data/sampleQueue';
import {
  loadQueue,
  resetQueueStorage,
  saveQueue,
} from '../services/queueStorage';

// Admin Dashboard Page
export default function AdminDashboard() {
  const [queue, setQueue] = useState(() => loadQueue());
  const [adminNotice, setAdminNotice] = useState('');

  const totalTokens = queue.length;
  const waitingTokens = queue.filter(
    (item) => item.status === QUEUE_STATUSES.WAITING
  ).length;
  const currentlyServingItem = queue.find(
    (item) => item.status === QUEUE_STATUSES.SERVING
  );
  const currentlyServingToken = currentlyServingItem
    ? currentlyServingItem.tokenNumber
    : 'None';
  const completedTokens = queue.filter(
    (item) => item.status === QUEUE_STATUSES.COMPLETED
  ).length;

  const updateQueue = (nextQueue, notice) => {
    setQueue(nextQueue);
    saveQueue(nextQueue);
    if (notice !== undefined) {
      setAdminNotice(notice);
    }
  };

  const handleCallNext = () => {
    const waitingList = queue
      .filter((item) => item.status === QUEUE_STATUSES.WAITING)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    const nextWaiting = waitingList[0];
    const currentServing = queue.find(
      (item) => item.status === QUEUE_STATUSES.SERVING
    );

    if (!nextWaiting && !currentServing) {
      setAdminNotice('No waiting tokens in the queue to call.');
      return;
    }

    const nextQueue = queue.map((item) => {
      if (item.status === QUEUE_STATUSES.SERVING) {
        return { ...item, status: QUEUE_STATUSES.COMPLETED };
      }
      if (nextWaiting && item.id === nextWaiting.id) {
        return { ...item, status: QUEUE_STATUSES.SERVING };
      }
      return item;
    });

    if (!nextWaiting && currentServing) {
      updateQueue(
        nextQueue,
        `Completed ${currentServing.tokenNumber}. No waiting tokens left in the queue.`
      );
      return;
    }

    const notice = currentServing
      ? `Completed ${currentServing.tokenNumber}. Now serving ${nextWaiting.tokenNumber} (${nextWaiting.studentName}).`
      : `Now serving ${nextWaiting.tokenNumber} (${nextWaiting.studentName}).`;

    updateQueue(nextQueue, notice);
  };

  const handleServeToken = (tokenId) => {
    const target = queue.find((item) => item.id === tokenId);
    if (!target) {
      return;
    }

    if (target.status === QUEUE_STATUSES.SERVING) {
      setAdminNotice(`${target.tokenNumber} is already Currently Serving.`);
      return;
    }

    const previousServing = queue.find(
      (item) => item.status === QUEUE_STATUSES.SERVING && item.id !== tokenId
    );

    const nextQueue = queue.map((item) => {
      if (item.id === tokenId) {
        return { ...item, status: QUEUE_STATUSES.SERVING };
      }
      if (item.status === QUEUE_STATUSES.SERVING) {
        return { ...item, status: QUEUE_STATUSES.COMPLETED };
      }
      return item;
    });

    const notice = previousServing
      ? `Completed ${previousServing.tokenNumber} and marked ${target.tokenNumber} (${target.studentName}) as Currently Serving.`
      : `Marked ${target.tokenNumber} (${target.studentName}) as Currently Serving.`;

    updateQueue(nextQueue, notice);
  };

  const handleCompleteToken = (tokenId) => {
    const target = queue.find((item) => item.id === tokenId);
    if (!target) {
      return;
    }

    if (target.status === QUEUE_STATUSES.COMPLETED) {
      setAdminNotice(`${target.tokenNumber} is already Completed.`);
      return;
    }

    const nextQueue = queue.map((item) =>
      item.id === tokenId
        ? { ...item, status: QUEUE_STATUSES.COMPLETED }
        : item
    );

    updateQueue(
      nextQueue,
      `Marked ${target.tokenNumber} (${target.studentName}) as Completed.`
    );
  };

  const handleResetQueue = () => {
    const freshQueue = resetQueueStorage();
    setQueue(freshQueue);
    setAdminNotice('Queue reset to initial sample data.');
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
