/**
 * Format a date string to a relative human-readable label.
 * e.g. "2 hours ago", "3 days ago"
 */
export function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (mins  < 1)   return 'Just now';
  if (mins  < 60)  return `${mins}m ago`;
  if (hours < 24)  return `${hours}h ago`;
  return `${days}d ago`;
}

/**
 * Format coordinates to a clean DMS-style string.
 */
export function formatCoord(val, posLabel, negLabel) {
  const abs = Math.abs(val).toFixed(4);
  const dir = val >= 0 ? posLabel : negLabel;
  return `${abs}° ${dir}`;
}

/**
 * Determine day/night side from ISS visibility field.
 */
export function isDaylight(visibility) {
  return visibility === 'daylight';
}

/**
 * Clamp a number between min and max.
 */
export function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}

/**
 * Truncate text to a maximum length, appending "…" if cut.
 */
export function truncate(str, max = 90) {
  return str && str.length > max ? str.slice(0, max).trimEnd() + '…' : str;
}
