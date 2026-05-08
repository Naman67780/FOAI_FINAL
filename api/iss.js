// api/iss.js — Vercel Serverless Function
// Try Open Notify first; fallback to wheretheiss.at if it fails

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  // Try Open Notify first (HTTP - works from server side)
  try {
    const response = await fetch('http://api.open-notify.org/iss-now.json');
    if (response.ok) {
      const data = await response.json();
      const { iss_position, timestamp } = data;
      return res.status(200).json({
        latitude:  parseFloat(iss_position.latitude),
        longitude: parseFloat(iss_position.longitude),
        timestamp: timestamp,
        velocity:  null,
        _source:   'open-notify',
      });
    }
  } catch (e) {
    console.warn('[iss] open-notify failed, trying wheretheiss.at', e.message);
  }

  // Fallback: wheretheiss.at (HTTPS, also provides velocity)
  try {
    const response = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
    if (!response.ok) throw new Error(`wheretheiss.at error: ${response.status}`);
    const data = await response.json();
    return res.status(200).json({
      latitude:  parseFloat(data.latitude),
      longitude: parseFloat(data.longitude),
      timestamp: Math.floor(data.timestamp),
      velocity:  parseFloat(data.velocity), // km/h
      _source:   'wheretheiss.at',
    });
  } catch (err) {
    return res.status(502).json({ error: 'Failed to fetch ISS position', detail: err.message });
  }
}
