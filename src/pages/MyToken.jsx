import { Link } from 'react-router-dom';
import TokenCard from '../components/TokenCard';
import { loadActiveToken, loadQueue } from '../services/queueStorage';

export default function MyToken() {
  const activeToken = loadActiveToken();
  const queue = loadQueue();

  // Calculate position among Waiting tokens (if this token is still Waiting)
  const waitingQueue = queue.filter((item) => item.status === 'Waiting');
  const queuePosition = activeToken
    ? waitingQueue.findIndex(
        (item) =>
          String(item.id) === String(activeToken.id) ||
          String(item.tokenNumber) === String(activeToken.tokenNumber)
      ) + 1
    : 0;

  return (
    <div>
      <h1>My Token</h1>

      {!activeToken ? (
        <div className="notice">
          No active token found.{' '}
          <Link to="/generate">Generate a Token</Link> to get started.
        </div>
      ) : (
        <>
          {queuePosition > 0 && (
            <div className="notice success">
              Your position in the waiting queue:{' '}
              <strong>#{queuePosition}</strong> of {waitingQueue.length}
            </div>
          )}

          <TokenCard token={activeToken} />
        </>
      )}
    </div>
  );
}
