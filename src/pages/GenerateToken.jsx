import { useState } from 'react';
import TokenForm from '../components/TokenForm';
import {
  generateNextTokenNumber,
  saveActiveToken,
  saveQueue,
} from '../services/queueStorage';

// Generate Token Page
// TODO: Implement full validation, unique token generation, LocalStorage persistence,
// and feedback/navigation after a token is created.
export default function GenerateToken() {
  const [statusMessage, setStatusMessage] = useState('');

  const handleTokenSubmit = (formData) => {
    // Placeholder handler: does not validate or persist a real token yet.
    const placeholderTokenNumber = generateNextTokenNumber([]);
    saveQueue([]);
    saveActiveToken(null);

    console.log('TODO: Create and save token from form data:', formData);
    setStatusMessage(
      `Placeholder submit triggered (preview token: ${placeholderTokenNumber}). TODO: Implement token generation and LocalStorage persistence.`
    );
  };

  return (
    <div>
      <h1>Generate Token</h1>
      <p>
        Fill in your student details and select the stationery service you need.
      </p>

      {statusMessage && <div className="notice">{statusMessage}</div>}

      <TokenForm onSubmitToken={handleTokenSubmit} />
    </div>
  );
}
