import { QUEUE_STATUSES, SERVICE_DURATIONS_SECONDS } from '../data/sampleQueue';

const STATUS_PRIORITY = {
  [QUEUE_STATUSES.SERVING]: 0,
  [QUEUE_STATUSES.WAITING]: 1,
  [QUEUE_STATUSES.COMPLETED]: 2,
};

export function getServiceDurationSeconds(serviceType) {
  return (
    SERVICE_DURATIONS_SECONDS[serviceType] ?? SERVICE_DURATIONS_SECONDS.Other
  );
}

export function formatDuration(totalSeconds) {
  const safeSeconds = Math.max(0, Math.round(totalSeconds || 0));
  if (safeSeconds < 60) {
    return `${safeSeconds} sec${safeSeconds === 1 ? '' : 's'}`;
  }

  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  const minPart = `${minutes} min${minutes === 1 ? '' : 's'}`;

  if (seconds === 0) {
    return minPart;
  }

  return `${minPart} ${seconds} sec${seconds === 1 ? '' : 's'}`;
}

export function sortQueueFCFS(queue = []) {
  return [...queue].sort((a, b) => {
    const priorityDiff =
      (STATUS_PRIORITY[a.status] ?? 3) - (STATUS_PRIORITY[b.status] ?? 3);
    if (priorityDiff !== 0) {
      return priorityDiff;
    }
    return new Date(a.createdAt) - new Date(b.createdAt);
  });
}

/**
 * Compute cumulative estimated wait time (in seconds) for each active token in FCFS order.
 * Each waiting token's wait is the sum of service durations of all preceding active tokens.
 */
export function computeEstimatedWaitMap(queue = []) {
  const orderedActive = sortQueueFCFS(
    queue.filter((item) => item.status !== QUEUE_STATUSES.COMPLETED)
  );

  const waitById = {};
  let cumulativeSeconds = 0;

  for (const item of orderedActive) {
    waitById[item.id] = item.status === QUEUE_STATUSES.SERVING ? 0 : cumulativeSeconds;
    cumulativeSeconds += getServiceDurationSeconds(item.serviceType);
  }

  return {
    waitById,
    totalActiveWaitSeconds: cumulativeSeconds,
  };
}

export function maskStudentName(name = '') {
  return String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) =>
      part.length <= 1 ? part : `${part[0]}${'*'.repeat(Math.min(part.length - 1, 4))}`
    )
    .join(' ');
}

export function maskStudentId(studentId = '') {
  const raw = String(studentId).trim();
  if (raw.length <= 3) {
    return '*'.repeat(raw.length);
  }
  if (raw.length <= 5) {
    return `${raw.slice(0, 1)}${'*'.repeat(raw.length - 2)}${raw.slice(-1)}`;
  }
  return `${raw.slice(0, 2)}${'*'.repeat(raw.length - 5)}${raw.slice(-3)}`;
}
