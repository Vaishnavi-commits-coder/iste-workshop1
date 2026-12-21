import { sampleQueue } from '../data/sampleQueue';

export const QUEUE_STORAGE_KEY = 'stationery_queue_items';
export const ACTIVE_TOKEN_STORAGE_KEY = 'stationery_active_token_id';

/**
 * Load queue items from LocalStorage.
 * Parses persisted queue data safely and falls back to sampleQueue on first load.
 */
export function loadQueue() {
  try {
    const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Failed to load queue from LocalStorage:', error);
  }

  return sampleQueue.map((item) => ({ ...item }));
}

/**
 * Save the queue array to LocalStorage.
 */
export function saveQueue(queue) {
  try {
    localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
  } catch (error) {
    console.error('Failed to save queue to LocalStorage:', error);
  }
}

/**
 * Retrieve the currently active student's token.
 * TODO: Read ACTIVE_TOKEN_STORAGE_KEY from LocalStorage and match it against the saved queue.
 */
export function loadActiveToken() {
  // Starter implementation: returns a hardcoded sample waiting token for display purposes.
  return sampleQueue.find((item) => item.tokenNumber === 'ST-004') || null;
}

/**
 * Save the newly generated token ID for the current student.
 * TODO: Store the generated token ID in LocalStorage so MyToken displays the student's real token.
 */
export function saveActiveToken(tokenId) {
  console.log('TODO: Save active token ID to LocalStorage:', tokenId);
}

/**
 * Generate the next unique sequential token number (e.g., ST-010).
 * TODO: Inspect existing token numbers in the queue and increment cleanly without collisions.
 */
export function generateNextTokenNumber(queue = []) {
  console.log('TODO: Implement automatic token numbering for queue length:', queue.length);
  return 'ST-000';
}

/**
 * Reset queue data back to initial sample entries.
 */
export function resetQueueStorage() {
  try {
    localStorage.removeItem(QUEUE_STORAGE_KEY);
    localStorage.removeItem(ACTIVE_TOKEN_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to reset queue in LocalStorage:', error);
  }

  return sampleQueue.map((item) => ({ ...item }));
}
