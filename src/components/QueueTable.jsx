import { QUEUE_STATUSES } from '../data/sampleQueue';

function maskName(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'Student';
  return parts
    .map((part) => (part.length <= 2 ? `${part[0]}*` : `${part[0]}${'*'.repeat(part.length - 2)}${part[part.length - 1]}`))
    .join(' ');
}

function maskId(id = '') {
  const value = String(id).trim();
  if (value.length <= 4) return '****';
  return `${'*'.repeat(value.length - 4)}${value.slice(-4)}`;
}

export default function QueueTable({
  items = [],
  showActions = false,
  onServeToken,
  onCompleteToken,
}) {
  if (items.length === 0) {
    return (
      <div className="notice">
        No queue entries match the current view. Generate a token or adjust your
        filters.
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="queue-table">
        <thead>
          <tr>
            <th>Token #</th>
            <th>Student</th>
            <th>Department</th>
            <th>Service Type</th>
            <th>Status</th>
            {showActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const serviceLabel =
              item.serviceType ||
              item.serviceRequired ||
              item.serviceRequested ||
              item.service ||
              '—';

            const studentLabel = showActions
              ? `${item.studentName} (${item.studentId})`
              : `${maskName(item.studentName)} (${maskId(item.studentId)})`;

            const statusClass = `status-label status-${String(
              item.status || ''
            )
              .toLowerCase()
              .replace(/\s+/g, '-')}`;

            return (
              <tr key={item.id}>
                <td>
                  <strong>{item.tokenNumber}</strong>
                </td>
                <td>{studentLabel}</td>
                <td>{item.department}</td>
                <td>{serviceLabel}</td>
                <td>
                  <span className={statusClass}>{item.status}</span>
                </td>
                {showActions && (
                  <td>
                    <button
                      type="button"
                      disabled={
                        item.status === QUEUE_STATUSES.SERVING ||
                        item.status === QUEUE_STATUSES.COMPLETED
                      }
                      onClick={() => onServeToken && onServeToken(item.id)}
                    >
                      Mark Serving
                    </button>{' '}
                    <button
                      type="button"
                      disabled={item.status === QUEUE_STATUSES.COMPLETED}
                      onClick={() => onCompleteToken && onCompleteToken(item.id)}
                    >
                      Mark Completed
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
