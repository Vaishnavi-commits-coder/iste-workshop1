import { useState } from 'react';
import { Link } from 'react-router-dom';
import TokenForm from '../components/TokenForm';
import { QUEUE_STATUSES } from '../data/sampleQueue';
import {
  generateNextTokenNumber,
  loadQueue,
  saveActiveToken,
  saveQueue,
} from '../services/queueStorage';

export default function GenerateToken() {
  const [createdToken, setCreatedToken] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleTokenSubmit = (formData) => {
    const studentName = String(formData?.studentName || '').trim();
    const studentId = String(formData?.studentId || '').trim();
    const department = String(formData?.department || '').trim();

    if (!studentName || !studentId || !department) {
      setErrorMessage('Please fill in Student Name, Student ID, and Department.');
      return;
    }

    const currentQueue = loadQueue();
    const tokenNumber = generateNextTokenNumber(currentQueue);

    const newToken = {
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${tokenNumber}-${Date.now()}`,
      tokenNumber,
      studentName,
      studentId,
      department,
      yearOfStudy: formData?.yearOfStudy || '',
      serviceType:
        formData?.serviceType ||
        formData?.serviceRequired ||
        formData?.service ||
        '',
      description: String(formData?.description || '').trim(),
      status: QUEUE_STATUSES.WAITING,
      createdAt: new Date().toISOString(),
    };

    const updatedQueue = [...currentQueue, newToken];
    saveQueue(updatedQueue);
    saveActiveToken(newToken.id);

    setErrorMessage('');
    setCreatedToken(newToken);
  };

  return (
    <div>
      <h1>Generate Token</h1>
      <p>
        Fill in your student details and select the stationery service you need.
      </p>

      {errorMessage && <div className="notice error">{errorMessage}</div>}

      {createdToken && (
        <div className="notice success" role="status">
          Token <strong>{createdToken.tokenNumber}</strong> generated and saved
          for {createdToken.studentName}.{' '}
          <Link to="/my-token">View My Token</Link>
        </div>
      )}

      <TokenForm onSubmitToken={handleTokenSubmit} />
    </div>
  );
}
