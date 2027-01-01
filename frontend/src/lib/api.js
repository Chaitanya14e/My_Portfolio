const API_BASE = (
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? 'https://my-portfolio-zrkh.onrender.com' : '')
).replace(/\/+$/, '');

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

const PORTFOLIO_CACHE_KEY = `portfolio-bootstrap-v1:${API_BASE}`;

function isPortfolioPayload(data) {
  return data && Array.isArray(data.projects) && Array.isArray(data.experiences) &&
    Array.isArray(data.certifications);
}

export function readCachedPortfolio() {
  try {
    const cached = JSON.parse(localStorage.getItem(PORTFOLIO_CACHE_KEY));
    return isPortfolioPayload(cached) ? cached : null;
  } catch {
    return null;
  }
}

export async function fetchPortfolioBootstrap({ signal, retries = 2 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const data = await request('/api/portfolio/bootstrap', { signal });
      if (!isPortfolioPayload(data)) throw new Error('Portfolio data is unavailable.');
      try {
        localStorage.setItem(PORTFOLIO_CACHE_KEY, JSON.stringify(data));
      } catch {
        // The page still works when browser storage is unavailable.
      }
      return data;
    } catch (err) {
      if (signal?.aborted) throw err;
      lastError = err;
      if (attempt < retries) {
        // Wait for Render free-tier cold start before retrying
        await new Promise((resolve) => setTimeout(resolve, 4000));
      }
    }
  }
  throw lastError;
}

export function syncGithubPortfolio() {
  return request('/api/portfolio/sync-github', { method: 'POST' });
}

export function sendChatMessage(message, history = []) {
  return request('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message, history }),
  });
}

export async function streamChatMessage(
  message,
  history = [],
  { onStatus, onToken, onDone, onError } = {}
) {
  const res = await fetch(`${API_BASE}/api/chat/stream`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  });

  if (!res.ok || !res.body) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Stream request failed (${res.status})`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const parts = buffer.split('\n\n');
    buffer = parts.pop() || '';

    for (const part of parts) {
      const line = part
        .split('\n')
        .find((l) => l.startsWith('data: '));
      if (!line) continue;

      try {
        const event = JSON.parse(line.slice(6));
        if (event.type === 'status') onStatus?.(event.text);
        else if (event.type === 'token') onToken?.(event.text);
        else if (event.type === 'done') onDone?.(event);
        else if (event.type === 'error') onError?.(new Error(event.error || 'Stream error'));
      } catch {
        // Ignore malformed chunk
      }
    }
  }
}
