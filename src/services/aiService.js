import axios from 'axios';

// ── Rule-based local responder ────────────────────────────────────────────────
function localAnswer(message, ctx) {
  const msg = message.toLowerCase().trim();

  // ISS location
  if (msg.includes('location') || msg.includes('where') || msg.includes('coordinate') || msg.includes('position')) {
    if (ctx?.iss_position) {
      const { latitude, longitude } = ctx.iss_position;
      const place = ctx.nearest_place || 'Unknown';
      return `The ISS is currently at latitude ${parseFloat(latitude).toFixed(4)}°, longitude ${parseFloat(longitude).toFixed(4)}°. Nearest location: ${place}.`;
    }
    return 'ISS position data is not yet available. Please wait a moment and try again.';
  }

  // ISS speed / velocity
  if (msg.includes('speed') || msg.includes('velocity') || msg.includes('fast') || msg.includes('km')) {
    if (ctx?.iss_speed != null) {
      return `The ISS is travelling at approximately ${parseFloat(ctx.iss_speed).toLocaleString()} km/h — that is about ${(parseFloat(ctx.iss_speed) / 3.6).toFixed(0)} m/s!`;
    }
    return 'Speed data is currently being calculated. Please try again in a moment.';
  }

  // People in space / crew
  if (msg.includes('people') || msg.includes('crew') || msg.includes('astronaut') || msg.includes('cosmonaut') || msg.includes('space')) {
    const crew = ctx?.mission_crew;
    if (crew && crew.length > 0) {
      const names = crew.map(p => `${p.name} (${p.craft})`).join(', ');
      return `There are ${crew.length} people aboard the ISS: ${names}.`;
    }
    return 'Crew data is currently unavailable. Please refresh and try again.';
  }

  // News / headlines
  if (msg.includes('news') || msg.includes('headline') || msg.includes('article') || msg.includes('breaking')) {
    const articles = ctx?.news_articles;
    if (articles && articles.length > 0) {
      const titles = articles.slice(0, 5).map((a, i) => `${i + 1}. ${a.title}`).join('\n');
      return `Here are the current top headlines:\n${titles}`;
    }
    return 'News data is still loading. Please try again shortly.';
  }

  // Article count
  if (msg.includes('count') || msg.includes('how many article') || msg.includes('total article')) {
    const count = ctx?.news_articles?.length;
    if (count != null) return `There are currently ${count} articles loaded on the dashboard (${ctx.news_articles.filter(a => a.category === 'Technology').length} Technology, ${ctx.news_articles.filter(a => a.category === 'Science').length} Science).`;
    return 'Article count is not yet available.';
  }

  // Summary
  if (msg.includes('summary') || msg.includes('summarize') || msg.includes('describe')) {
    const articles = ctx?.news_articles;
    const lat = ctx?.iss_position?.latitude;
    const lng = ctx?.iss_position?.longitude;
    const speed = ctx?.iss_speed;
    let summary = '';
    if (lat != null) summary += `ISS is at (${parseFloat(lat).toFixed(2)}°, ${parseFloat(lng).toFixed(2)}°)`;
    if (speed != null) summary += ` travelling at ${parseFloat(speed).toLocaleString()} km/h`;
    if (articles && articles.length > 0) summary += `. Top news: "${articles[0].title}" and "${articles[1]?.title || 'N/A'}".`;
    return summary || 'Dashboard data is still loading.';
  }

  // Last updated
  if (msg.includes('last update') || msg.includes('when') || msg.includes('time')) {
    if (ctx?.last_updated) return `The dashboard data was last updated at ${new Date(ctx.last_updated).toLocaleTimeString()}.`;
  }

  // Out of scope
  return "I can only answer questions using the current ISS and news data shown on this dashboard.";
}

// ── Main export ───────────────────────────────────────────────────────────────
export async function sendToAI(message, dashboardContext) {
  // 1. Always try local rule-based answer first
  const local = localAnswer(message, dashboardContext);

  // 2. If the local answer is the "out of scope" reply, optionally try HF
  if (local !== "I can only answer questions using the current ISS and news data shown on this dashboard.") {
    return local;
  }

  // 3. Try Hugging Face only for out-of-scope (optional, non-blocking)
  try {
    const { data } = await axios.post('/api/chat', { message, dashboardContext }, { timeout: 10000 });
    if (data?.reply) return data.reply;
  } catch (e) {
    // HF unavailable — return the local out-of-scope message
  }

  return local;
}
