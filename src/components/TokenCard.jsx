import { Link } from 'react-router-dom';
import { QUEUE_STATUSES } from '../data/sampleQueue';
import { loadQueue } from '../services/queueStorage';

function formatRequestDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function getQueuePosition(token) {
  if (!token || token.status !== QUEUE_STATUSES.WAITING) return null;

  const waiting = loadQueue()
    .filter((item) => item.status === QUEUE_STATUSES.WAITING)
    .sort((a, b) => {
      const tA = Date.parse(a?.createdAt || '') || Number.MAX_SAFE_INTEGER;
      const tB = Date.parse(b?.createdAt || '') || Number.MAX_SAFE_INTEGER;
      if (tA !== tB) return tA - tB;
      return String(a.tokenNumber || '').localeCompare(
        String(b.tokenNumber || '')
      );
    });

  const index = waiting.findIndex(
    (item) =>
      String(item.id) === String(token.id) ||
      String(item.tokenNumber) === String(token.tokenNumber)
  );

  return index >= 0 ? { position: index + 1, total: waiting.length } : null;
}

export default function TokenCard({ token, queuePosition }) {
  if (!token) {
    return (
      <div className="card">
        <h3>No Active Token</h3>
        <p>You haven't requested a stationery token yet.</p>
        <Link className="button-link" to="/generate">
          Generate Token
        </Link>
      </div>
    );
  }

  const serviceLabel =
    token.serviceType ||
    token.serviceRequired ||
    token.serviceRequested ||
    token.service ||
    '—';

  const statusClass = `status-label status-${String(token.status || '')
    .toLowerCase()
    .replace(/\s+/g, '-')}`;

  const positionInfo =
    queuePosition != null
      ? { position: queuePosition, total: null }
      : getQueuePosition(token);

  return (
    <div className="card token-card">
      <div className="token-card-header">
        <h3>Token Number: {token.tokenNumber}</h3>
        <span className={statusClass}>{token.status}</span>
      </div>

      {positionInfo && (
        <p>
          <strong>Queue Position:</strong> #{positionInfo.position}
          {positionInfo.total ? ` of ${positionInfo.total}` : ''} (est.{' '}
          ~{positionInfo.position * 5} mins)
        </p>
      )}

      <p>
        <strong>Student Name:</strong> {token.studentName}
      </p>
      <p>
        <strong>Student ID:</strong> {token.studentId}
      </p>
      <p>
        <strong>Department:</strong> {token.department}
      </p>
      {token.yearOfStudy && (
        <p>
          <strong>Year of Study:</strong> {token.yearOfStudy}
        </p>
      )}
      <p>
        <strong>Service Requested:</strong> {serviceLabel}
      </p>
      {token.description && (
        <p>
          <strong>Description:</strong> {token.description}
        </p>
      )}
      <p>
        <strong>Request Date:</strong> {formatRequestDate(token.createdAt)}
      </p>
    </div>
  );
}
