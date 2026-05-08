import axios from 'axios';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

const SYSTEM_CONTEXT = `You are an expert AI assistant for a mission-control dashboard called "Real-Time ISS and News Intelligence". 
You help users understand:
- ISS (International Space Station) position, orbit, speed, and crew
- Space news and exploration updates
- General space science questions
Be concise, accurate, and enthusiastic about space. Keep responses under 150 words unless asked for detail.`;

/**
 * Send a message to Gemini and get a response.
 * @param {Array} history - [{role, text}] conversation history
 * @param {string} userMessage - Latest user message
 */
export async function sendToGemini(history, userMessage) {
  if (!API_KEY || API_KEY === 'your_gemini_api_key_here') {
    return getMockResponse(userMessage);
  }

  const contents = [
    { role: 'user', parts: [{ text: SYSTEM_CONTEXT }] },
    { role: 'model', parts: [{ text: 'Understood! I am your ISS & Space Intelligence assistant. How can I help you today?' }] },
    ...history.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: userMessage }] },
  ];

  const { data } = await axios.post(
    `${BASE_URL}?key=${API_KEY}`,
    { contents },
    { headers: { 'Content-Type': 'application/json' } }
  );

  return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';
}

function getMockResponse(message) {
  const lower = message.toLowerCase();
  if (lower.includes('iss') || lower.includes('station')) {
    return 'The ISS orbits Earth at approximately 400 km altitude, traveling at 7.66 km/s (~27,600 km/h). It completes one orbit every ~92 minutes — meaning the crew sees 16 sunrises per day! Add your Gemini API key in .env to enable real AI responses.';
  }
  if (lower.includes('speed') || lower.includes('fast')) {
    return 'The ISS travels at about 7.66 km/s (17,150 mph). At this speed, it completes a full orbit of Earth in roughly 92 minutes. Add your Gemini API key for real AI-powered responses!';
  }
  if (lower.includes('crew') || lower.includes('astronaut')) {
    return 'The ISS typically hosts 6–7 crew members from NASA, Roscosmos, ESA, JAXA, and CSA. Expedition crews rotate roughly every 6 months via Soyuz and SpaceX Crew Dragon spacecraft. Add your Gemini API key to enable full AI chat!';
  }
  return 'I\'m your ISS & Space AI assistant! To enable full AI capabilities, add your VITE_GEMINI_API_KEY in the .env file. For now, I can answer basic questions about the ISS speed, crew, orbit, and space news!';
}
