import { QUEUE_STATUSES } from '../data/sampleQueue';
import {
  formatDuration,
  getServiceDurationSeconds,
  maskStudentId,
  maskStudentName,
} from '../utils/queueUtils';

// Queue table shared between QueueStatus, Dashboard, and AdminDashboard.
export default function QueueTable({
  items = [],
  showActions = false,
  onServeToken,
  onCompleteToken,
  maskStudentDetails = false,
  estimatedWaitById = null,
  emptyMessage = 'No queue entries match the current view. Generate a token or adjust your filters.',
}) {
  if (items.length === 0) {
    return (
      <div className="notice empty-state">
        {emptyMessage}
      </div>
    );
  }

  const showEstimatedWait = Boolean(estimatedWaitById);

  const renderEstimatedWait = (item) => {
    if (item.status === QUEUE_STATUSES.SERVING) {
      return `Serving now (${formatDuration(getServiceDurationSeconds(item.serviceType))})`;
    }
    if (item.status === QUEUE_STATUSES.COMPLETED) {
      return 'Completed';
    }
    const waitSeconds = estimatedWaitById[item.id] ?? 0;
    return formatDuration(waitSeconds);
  };

  return (
    <div className="table-wrapper">
      <table className="queue-table">
        <thead>
          <tr>
            <th>Token #</th>
            <th>Student</th>
            <th>Department</th>
            <th>Service Type</th>
            {showEstimatedWait && <th>Est. Wait</th>}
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

            const shouldMask = maskStudentDetails || !showActions;
            const studentLabel = shouldMask
              ? `${maskStudentName(item.studentName)} (${maskStudentId(item.studentId)})`
              : `${item.studentName} (${item.studentId})`;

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
                {showEstimatedWait && <td>{renderEstimatedWait(item)}</td>}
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
