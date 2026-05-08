// api/astros.js — Vercel Serverless Function
// Returns current people in space from open-notify

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  try {
    const response = await fetch('http://api.open-notify.org/astros.json');
    if (!response.ok) throw new Error(`Upstream error: ${response.status}`);
    const data = await response.json();

    const byVehicle = (data.people || []).reduce((acc, person) => {
      acc[person.craft] = acc[person.craft] || [];
      acc[person.craft].push(person.name);
      return acc;
    }, {});

    res.status(200).json({
      number:    data.number || 0,
      people:    data.people || [],
      byVehicle,
    });
  } catch (err) {
    // Return safe fallback so UI never crashes
    res.status(200).json({
      number:    0,
      people:    [],
      byVehicle: {},
      _error:    err.message,
    });
  }
}
