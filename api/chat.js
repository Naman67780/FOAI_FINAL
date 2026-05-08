// api/chat.js — Vercel Serverless Function
// Proxies HuggingFace Inference API safely from backend

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  // Use VITE_AI_TOKEN as requested
  const token = process.env.VITE_AI_TOKEN || process.env.AI_TOKEN;
  
  if (!token) {
    return res.status(200).json({
      reply: "⚙️ AI service is temporarily unavailable. Please try again.",
    });
  }

  const { message, dashboardContext } = req.body || {};
  if (!message) return res.status(400).json({ error: 'message is required' });

  const SYSTEM = `You are a dashboard assistant. You can answer only using the provided dashboard context. If the answer is not available in the context, reply exactly: I can only answer questions using the current ISS and news data shown on this dashboard.

CURRENT DASHBOARD CONTEXT:
${typeof dashboardContext === 'object' ? JSON.stringify(dashboardContext, null, 2) : dashboardContext || 'No context available.'}`;

  const prompt = `<s>[INST] ${SYSTEM}\n\nUser Question: ${message} [/INST]`;

  try {
    const response = await fetch(
      'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 250,
            temperature: 0.4, // lower temperature for stricter adherence
            return_full_text: false,
            stop: ['</s>', '[INST]'],
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Hugging Face API failed with status ${response.status}`);
    }

    const data = await response.json();
    const raw = Array.isArray(data) ? data[0]?.generated_text : data?.generated_text;
    const reply = (raw || '')
      .replace(/<\/?s>/g, '')
      .replace(/\[INST\].*?\[\/INST\]/gs, '')
      .trim();

    res.status(200).json({ reply: reply || 'AI service is temporarily unavailable. Please try again.' });
  } catch (err) {
    console.error('[chat api error]', err.message);
    res.status(200).json({ reply: 'AI service is temporarily unavailable. Please try again.' });
  }
}
