import axios from 'axios';

// In-memory cache to avoid rate-limiting (min 12s between calls)
let _cache = null;
let _cacheTime = 0;
const MIN_INTERVAL_MS = 12000;

/**
 * Normalize any ISS API response shape to { latitude, longitude, timestamp, velocity }
 * Handles:
 *   - Vercel proxy format: { latitude, longitude, timestamp, velocity }
 *   - wheretheiss.at raw format: { latitude, longitude, timestamp, velocity, ... }
 *   - open-notify format: { iss_position: { latitude, longitude }, timestamp }
 */
function normalize(data) {
  // Open-notify format
  if (data.iss_position) {
    return {
      latitude:  parseFloat(data.iss_position.latitude),
      longitude: parseFloat(data.iss_position.longitude),
      timestamp: data.timestamp,
      velocity:  null,
    };
  }
  // wheretheiss.at / Vercel proxy format (both have top-level latitude)
  return {
    latitude:  parseFloat(data.latitude),
    longitude: parseFloat(data.longitude),
    timestamp: data.timestamp ? Math.floor(data.timestamp) : Date.now() / 1000,
    velocity:  data.velocity != null ? parseFloat(data.velocity) : null,
  };
}

/**
 * Fetch current ISS position.
 * In dev: /api/iss is proxied to wheretheiss.at by vite.config.js
 * In prod: /api/iss is the Vercel serverless function
 * Has in-memory cache to avoid rate-limit 429s.
 */
export async function fetchISSPosition() {
  // Return cached data if called too soon
  if (_cache && Date.now() - _cacheTime < MIN_INTERVAL_MS) {
    return _cache;
  }

  try {
    const { data } = await axios.get('/api/iss', { timeout: 8000 });
    const result = normalize(data);
    if (result.latitude != null && !isNaN(result.latitude)) {
      _cache = result;
      _cacheTime = Date.now();
      return result;
    }
    throw new Error('Invalid response shape');
  } catch (err) {
    // If we have a stale cache, return it rather than failing
    if (_cache) {
      console.warn('[ISS] Using stale cache due to error:', err.message);
      return _cache;
    }

    // Last resort: direct wheretheiss.at call
    console.warn('[ISS] Proxy failed, trying direct wheretheiss.at:', err.message);
    const { data } = await axios.get('https://api.wheretheiss.at/v1/satellites/25544', { timeout: 10000 });
    const result = normalize(data);
    _cache = result;
    _cacheTime = Date.now();
    return result;
  }
}

/**
 * Fetch astronauts in space. Falls back to safe defaults.
 */
export async function fetchAstronauts() {
  try {
    const { data } = await axios.get('/api/astros', { timeout: 8000 });
    // Handle both Vercel function format AND raw open-notify format
    if (data.people) {
      const byVehicle = data.byVehicle || data.people.reduce((acc, p) => {
        acc[p.craft] = acc[p.craft] || [];
        acc[p.craft].push(p.name);
        return acc;
      }, {});
      return { number: data.number || data.people.length, people: data.people, byVehicle };
    }
    return { number: 0, people: [], byVehicle: {} };
  } catch (e) {
    console.warn('[Astros] fetch failed:', e.message);
    return { number: 0, people: [], byVehicle: {} };
  }
}

/**
 * Reverse-geocode coordinates.
 */
export async function fetchLocation(lat, lon) {
  try {
    const { data } = await axios.get(`/api/location?lat=${lat}&lon=${lon}`, { timeout: 6000 });
    return data;
  } catch (e) {
    // Try Nominatim directly as fallback
    try {
      const r = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
        { timeout: 6000, headers: { 'User-Agent': 'ISS-Dashboard/1.0' } }
      );
      const d = r.data;
      const place = d.address?.city || d.address?.town || d.address?.county || d.address?.country || 'Over Ocean';
      return { place };
    } catch {
      return { place: 'Over Ocean' };
    }
  }
}
