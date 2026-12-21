import { QUEUE_STATUSES } from '../data/sampleQueue';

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
              item.serviceCategory ||
              item.service_type ||
              item.service ||
              '—';

            const statusKey = String(item.status || '')
              .toLowerCase()
              .replace(/\s+/g, '-');

            return (
              <tr key={item.id}>
                <td>
                  <strong>{item.tokenNumber}</strong>
                </td>
                <td>
                  {item.studentName} ({item.studentId})
                </td>
                <td>{item.department}</td>
                <td>{serviceLabel}</td>
                <td>
                  <span className={`status-label status-${statusKey}`}>
                    {item.status}
                  </span>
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
