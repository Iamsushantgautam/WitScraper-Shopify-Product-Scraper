/**
 * Fetches WitVault public prompts and Shopify apps from the server-side
 * `/api/witvault` endpoint so the API key stays strictly on the server
 * and is never exposed in the browser bundle or Network tab.
 */
export async function fetchWitvaultPublicData() {
  const res = await fetch('/api/witvault');
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `HTTP error! status: ${res.status}`);
  }
  return res.json();
}
