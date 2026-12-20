// Displays details for a single token.
// TODO: Add visual status badges, queue position estimate, and proper empty/error states.
export default function TokenCard({ token }) {
  if (!token) {
    return (
      <div className="card">
        <p>No token found.</p>
        {/* TODO: Add a link/button to Generate Token and a proper empty state message. */}
      </div>
    );
  }

  return (
    <div className="card token-card">
      <h3>Token Number: {token.tokenNumber}</h3>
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
        <strong>Service Requested:</strong> {token.serviceType}
      </p>
      {token.description && (
        <p>
          <strong>Description:</strong> {token.description}
        </p>
      )}
      <p>
        <strong>Status:</strong>{' '}
        <span className="status-label">{token.status}</span>
      </p>
      <p>
        <strong>Request Date:</strong> {token.createdAt}
      </p>
      {/* TODO: Format createdAt nicely and calculate current position in queue. */}
    </div>
  );
}
