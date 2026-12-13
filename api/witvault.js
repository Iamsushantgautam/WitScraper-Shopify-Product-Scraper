/* global process */

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.WITVAULT_API_KEY || process.env.VITE_PUBLIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server API key is not configured' });
  }

  try {
    const upstream = await fetch(
      `https://witvault-backend.onrender.com/api/apikeys/public/${encodeURIComponent(apiKey)}`,
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      }
    );

    const text = await upstream.text();
    res.status(upstream.status);
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json');
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    return res.send(text);
  } catch {
    return res.status(502).json({
      error: 'Failed to reach upstream WitVault service',
    });
  }
}
