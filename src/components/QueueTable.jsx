import { QUEUE_STATUSES } from '../data/sampleQueue';

// Plain queue table shared between QueueStatus and AdminDashboard.
// TODO: Implement queue ordering (FCFS), status filtering, masked student names for public view,
// and proper empty state handling.
export default function QueueTable({
  items = [],
  showActions = false,
  onServeToken,
  onCompleteToken,
}) {
  if (items.length === 0) {
    // TODO: Improve empty state UI when no queue entries match or exist.
    return <p>No queue entries available.</p>;
  }

  return (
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
        {items.map((item) => (
          <tr key={item.id}>
            <td>{item.tokenNumber}</td>
            <td>
              {/* TODO: Optionally mask student name/ID on the public Queue Status page. */}
              {item.studentName} ({item.studentId})
            </td>
            <td>{item.department}</td>
            <td>{item.serviceType}</td>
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
        ))}
      </tbody>
    </table>
  );
}
