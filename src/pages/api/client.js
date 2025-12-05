// Very small fetch wrapper for demonstration
export async function apiGet(url, options = {}) {
  const res = await fetch(url, {
    method: "GET",
    ...options,
  });

  if (!res.ok) {
    throw new Error(`API GET ${url} failed with status ${res.status}`);
  }

  return res.json();
}
