import axios from 'axios';

/**
 * Fallback demo articles shown when /api/news is unreachable from the browser.
 */
const FALLBACK_ARTICLES = [
  { title: 'NASA Artemis Mission Prepares for Lunar Return', description: 'NASA continues preparations for the Artemis program aimed at returning humans to the Moon.', url: 'https://www.nasa.gov', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'NASA' }, author: 'NASA Staff', category: 'Technology' },
  { title: 'SpaceX Starship Completes Successful Test Flight', description: 'SpaceX Starship completes another milestone test flight over the Gulf of Mexico.', url: 'https://www.spacex.com', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'SpaceX' }, author: 'SpaceX Team', category: 'Technology' },
  { title: 'James Webb Telescope Reveals New Galaxy Formation', description: 'The James Webb Space Telescope has captured unprecedented images of early galaxy formation.', url: 'https://webb.nasa.gov', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'NASA Webb' }, author: 'Webb Team', category: 'Technology' },
  { title: 'AI Chip Manufacturing Reaches New Efficiency Milestone', description: 'New fabrication techniques push AI chip performance to record levels while reducing power consumption.', url: 'https://www.techcrunch.com', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'TechCrunch' }, author: 'Tech Reporter', category: 'Technology' },
  { title: 'Quantum Computing Breaks Classical Encryption Barrier', description: 'Researchers demonstrate quantum advantage in solving previously intractable computational problems.', url: 'https://www.nature.com', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'Nature' }, author: 'Science Writer', category: 'Technology' },
  { title: 'ISS Crew Completes Record-Setting Spacewalk', description: 'Astronauts aboard the ISS complete a 7-hour spacewalk to upgrade solar arrays.', url: 'https://www.nasa.gov/iss', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'NASA ISS' }, author: 'ISS Reporter', category: 'Science' },
  { title: 'New Exoplanet Discovered in Habitable Zone', description: 'Astronomers confirm a rocky exoplanet orbiting within the habitable zone of a nearby star system.', url: 'https://www.eso.org', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'ESO' }, author: 'Astronomy Team', category: 'Science' },
  { title: 'CERN Announces Discovery of New Particle', description: 'Scientists at CERN report evidence of a previously unknown subatomic particle in latest collision data.', url: 'https://www.cern.ch', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'CERN' }, author: 'CERN Physics Team', category: 'Science' },
  { title: 'Marine Biology: Deep Ocean Species Census Completed', description: 'A decade-long survey documents thousands of new deep-sea species previously unknown to science.', url: 'https://www.oceanscience.org', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'Ocean Science' }, author: 'Marine Biologist', category: 'Science' },
  { title: 'Climate Science: Arctic Ice Shelf Stabilization Observed', description: 'New satellite data shows unexpected stabilization in parts of the Arctic ice shelf.', url: 'https://www.climate.nasa.gov', urlToImage: null, publishedAt: new Date().toISOString(), source: { name: 'NASA Climate' }, author: 'Climate Researcher', category: 'Science' },
];

/**
 * Fetch 5 tech + 5 science articles via proxy, with fallback demo data.
 */
export async function fetchBreakingNews() {
  try {
    const [techRes, scienceRes] = await Promise.all([
      axios.get('/api/news?category=technology&pageSize=5', { timeout: 8000 }),
      axios.get('/api/news?category=science&pageSize=5', { timeout: 8000 }),
    ]);

    const techArticles    = (techRes.data.articles    || []).map(a => ({ ...a, category: 'Technology' }));
    const scienceArticles = (scienceRes.data.articles || []).map(a => ({ ...a, category: 'Science' }));
    const combined = [...techArticles, ...scienceArticles];

    // If both returned empty (shouldn't happen with our api fix), use fallback
    if (combined.length === 0) return FALLBACK_ARTICLES;
    return combined;
  } catch (error) {
    console.warn('[news] Proxy failed, using fallback demo data:', error.message);
    return FALLBACK_ARTICLES;
  }
}

// ── Cache (15-minute TTL) ──────────────────────────────────────────
const CACHE_KEY = 'iss_news_cache';
const CACHE_TTL = 15 * 60 * 1000;

export function getCachedNews() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    const { timestamp, data } = JSON.parse(cached);
    if (Date.now() - timestamp > CACHE_TTL) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

export function setCachedNews(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data }));
  } catch {
    // storage full — ignore
  }
}
