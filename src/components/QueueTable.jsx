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
  emptyMessage = 'No queue entries available.',
}) {
  if (items.length === 0) {
    return (
      <div className="card empty-state">
        <p>{emptyMessage}</p>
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
          const displayName = maskStudentDetails
            ? maskStudentName(item.studentName)
            : item.studentName;
          const displayId = maskStudentDetails
            ? maskStudentId(item.studentId)
            : item.studentId;

          return (
            <tr key={item.id}>
              <td>{item.tokenNumber}</td>
              <td>
                {displayName} ({displayId})
              </td>
              <td>{item.department}</td>
              <td>{item.serviceType}</td>
              {showEstimatedWait && <td>{renderEstimatedWait(item)}</td>}
              <td>
                <span className="status-label">{item.status}</span>
              </td>
              {showActions && (
                <td>
                  <button
                    type="button"
                    disabled={item.status === QUEUE_STATUSES.SERVING}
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
  );
}
