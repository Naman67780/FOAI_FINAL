// api/news.js — Vercel Serverless Function
// Proxies NewsAPI. Returns fallback demo data if key is missing.

const FALLBACK_ARTICLES = [
  { title: 'NASA Artemis Mission Prepares for Lunar Return', description: 'NASA continues preparations for the Artemis program aimed at returning humans to the Moon.', url: 'https://www.nasa.gov', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'NASA' }, author: 'NASA Staff', category: 'technology' },
  { title: 'SpaceX Starship Completes Successful Test Flight', description: 'SpaceX Starship completes another milestone test flight over the Gulf of Mexico.', url: 'https://www.spacex.com', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'SpaceX' }, author: 'SpaceX Team', category: 'technology' },
  { title: 'James Webb Telescope Reveals New Galaxy Formation', description: 'The James Webb Space Telescope has captured unprecedented images of early galaxy formation.', url: 'https://webb.nasa.gov', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'NASA Webb' }, author: 'Webb Team', category: 'technology' },
  { title: 'AI Chip Manufacturing Reaches New Efficiency Milestone', description: 'New fabrication techniques push AI chip performance to record levels while reducing power consumption.', url: 'https://www.techcrunch.com', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'TechCrunch' }, author: 'Tech Reporter', category: 'technology' },
  { title: 'Quantum Computing Breaks Classical Encryption Barrier', description: 'Researchers demonstrate quantum advantage in solving previously intractable computational problems.', url: 'https://www.nature.com', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'Nature' }, author: 'Science Writer', category: 'technology' },
  { title: 'ISS Crew Completes Record-Setting Spacewalk', description: 'Astronauts aboard the International Space Station complete a 7-hour spacewalk to upgrade solar arrays.', url: 'https://www.nasa.gov/iss', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'NASA ISS' }, author: 'ISS Reporter', category: 'science' },
  { title: 'New Exoplanet Discovered in Habitable Zone', description: 'Astronomers confirm a rocky exoplanet orbiting within the habitable zone of a nearby star system.', url: 'https://www.eso.org', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'ESO' }, author: 'Astronomy Team', category: 'science' },
  { title: 'CERN Announces Discovery of New Particle', description: 'Scientists at CERN report evidence of a previously unknown subatomic particle in latest collision data.', url: 'https://www.cern.ch', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'CERN' }, author: 'CERN Physics Team', category: 'science' },
  { title: 'Marine Biology: Deep Ocean Species Census Completed', description: 'A decade-long survey documents thousands of new deep-sea species previously unknown to science.', url: 'https://www.oceanscience.org', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'Ocean Science' }, author: 'Marine Biologist', category: 'science' },
  { title: 'Climate Science: Arctic Ice Shelf Stabilization Observed', description: 'New satellite data shows unexpected stabilization in parts of the Arctic ice shelf following policy changes.', url: 'https://www.climate.nasa.gov', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'NASA Climate' }, author: 'Climate Researcher', category: 'science' },
];

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const apiKey = process.env.NEWS_API_KEY;
  const { category = 'general', pageSize = '5' } = req.query;

  // No API key → return fallback demo data immediately
  if (!apiKey) {
    const filtered = FALLBACK_ARTICLES.filter(a => a.category === category).slice(0, parseInt(pageSize));
    return res.status(200).json({ articles: filtered, totalResults: filtered.length, _source: 'fallback' });
  }

  try {
    const endpoint = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=${pageSize}&apiKey=${apiKey}`;
    const response = await fetch(endpoint);

    if (!response.ok) throw new Error(`NewsAPI error: ${response.status}`);
    const data = await response.json();

    if (!data.articles || data.articles.length === 0) throw new Error('No articles returned');

    const articles = data.articles.map(a => ({
      title:       a.title       || 'Untitled',
      description: a.description || '',
      url:         a.url         || '#',
      urlToImage:  a.urlToImage  || null,
      publishedAt: a.publishedAt || new Date().toISOString(),
      source:      { name: a.source?.name || 'Unknown' },
      author:      a.author      || null,
    }));

    res.status(200).json({ articles, totalResults: data.totalResults || articles.length });
  } catch (err) {
    // API failed → return fallback so demo never breaks
    console.warn('[news] API failed, using fallback:', err.message);
    const filtered = FALLBACK_ARTICLES.filter(a => a.category === category).slice(0, parseInt(pageSize));
    res.status(200).json({ articles: filtered, totalResults: filtered.length, _source: 'fallback' });
  }
}
