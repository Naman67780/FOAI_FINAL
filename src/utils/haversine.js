/**
 * Calculates the distance between two points on Earth using the Haversine formula.
 * @param {number} lat1 - Latitude of point 1 in degrees.
 * @param {number} lon1 - Longitude of point 1 in degrees.
 * @param {number} lat2 - Latitude of point 2 in degrees.
 * @param {number} lon2 - Longitude of point 2 in degrees.
 * @returns {number} Distance in kilometers.
 */
export const getDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

/**
 * Calculates speed in km/h based on two positions and their timestamps.
 * @param {Object} pos1 - { latitude, longitude, timestamp }
 * @param {Object} pos2 - { latitude, longitude, timestamp }
 * @returns {number|null} Speed in km/h or null if calculation is not possible.
 */
export const calculateISSSpeed = (pos1, pos2) => {
  if (!pos1 || !pos2 || pos1.timestamp === pos2.timestamp) return null;

  const distance = getDistance(
    pos1.latitude,
    pos1.longitude,
    pos2.latitude,
    pos2.longitude
  );

  const timeDiffHours = Math.abs(pos2.timestamp - pos1.timestamp) / 3600;
  
  if (timeDiffHours === 0) return 0;

  return distance / timeDiffHours;
};
