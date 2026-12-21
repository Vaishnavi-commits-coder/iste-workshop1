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
<<<<<<< HEAD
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
=======
    if (!raw) return [...sampleQueue];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...sampleQueue];
  } catch {
    return [...sampleQueue];
  }
>>>>>>> 23618eb (Implement LocalStorage persistence and sequential ST-xxx token generation)
}

/**
 * Save the queue array to LocalStorage.
 */
export function saveQueue(queue) {
  try {
    localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
<<<<<<< HEAD
  } catch (error) {
    console.error('Failed to save queue to LocalStorage:', error);
=======
  } catch (err) {
    console.error('Failed to save queue to LocalStorage:', err);
>>>>>>> 23618eb (Implement LocalStorage persistence and sequential ST-xxx token generation)
  }
}


/**
 * Retrieve the currently active student's token.
 * TODO: Read ACTIVE_TOKEN_STORAGE_KEY from LocalStorage and match it against the saved queue.
 */
export function loadActiveToken() {
  try {
    const activeId = localStorage.getItem(ACTIVE_TOKEN_STORAGE_KEY);
    if (!activeId) return null;

    const queue = loadQueue();
    return (
      queue.find(
        (item) =>
          String(item?.id) === activeId ||
          String(item?.tokenNumber) === activeId
      ) || null
    );
  } catch {
    return null;
  }
}

/**
 * Save the newly generated token ID for the current student.
 * TODO: Store the generated token ID in LocalStorage so MyToken displays the student's real token.
 */
export function saveActiveToken(tokenId) {
  try {
    if (tokenId === null || tokenId === undefined || tokenId === '') {
      localStorage.removeItem(ACTIVE_TOKEN_STORAGE_KEY);
      return;
    }
    localStorage.setItem(ACTIVE_TOKEN_STORAGE_KEY, String(tokenId));
  } catch (err) {
    console.error('Failed to save active token ID to LocalStorage:', err);
  }
}


/**
 * Generate the next unique sequential token number (e.g., ST-010).
 * TODO: Inspect existing token numbers in the queue and increment cleanly without collisions.
 */
export function generateNextTokenNumber(queue = []) {
  let maxNumber = 0;

  for (const item of Array.isArray(queue) ? queue : []) {
    const rawCode = item?.tokenNumber ?? item?.token ?? '';
    const match = String(rawCode).trim().match(/^ST-(\d+)$/i);
    if (match) {
      const num = Number.parseInt(match[1], 10);
      if (Number.isFinite(num) && num > maxNumber) {
        maxNumber = num;
      }
    }
  }

  return `ST-${String(maxNumber + 1).padStart(3, '0')}`;
}


/**
 * Reset queue data back to initial sample entries.
 */
export function resetQueueStorage() {
  try {
    localStorage.removeItem(QUEUE_STORAGE_KEY);
    localStorage.removeItem(ACTIVE_TOKEN_STORAGE_KEY);
<<<<<<< HEAD
  } catch (error) {
    console.error('Failed to reset queue in LocalStorage:', error);
=======
  } catch (err) {
    console.error('Failed to reset queue LocalStorage:', err);
>>>>>>> 23618eb (Implement LocalStorage persistence and sequential ST-xxx token generation)
  }

  return sampleQueue.map((item) => ({ ...item }));
}
