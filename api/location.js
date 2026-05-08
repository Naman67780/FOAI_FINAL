// api/location.js — Vercel Serverless Function
// Reverse-geocodes ISS lat/lon using Nominatim (OpenStreetMap)

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const { lat, lon } = req.query;
  if (!lat || !lon) {
    return res.status(400).json({ error: 'lat and lon query params are required.' });
  }

  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=6&addressdetails=1`;
    const response = await fetch(url, {
      headers: { 'User-Agent': 'ISS-Dashboard/1.0 (educational project)' },
    });

    if (!response.ok) throw new Error(`Nominatim error: ${response.status}`);
    const data = await response.json();

    // Extract the most useful place label
    const addr = data.address || {};
    const place =
      addr.city        ||
      addr.town        ||
      addr.village     ||
      addr.county      ||
      addr.state       ||
      addr.country     ||
      data.display_name?.split(',')[0] ||
      null;

    res.status(200).json({
      place: place || 'Over ocean / remote area',
      country: addr.country || null,
      display: data.display_name || null,
    });
  } catch (err) {
    // Non-fatal — ocean / remote is a valid case
    res.status(200).json({ place: 'Over ocean / remote area', country: null, display: null });
  }
}
