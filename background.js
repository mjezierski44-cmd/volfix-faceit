const API = 'https://open.faceit.com/data/v4';

async function getSettings() {
  const data = await chrome.storage.local.get(['apiKey']);
  return { apiKey: (data.apiKey || '').trim() };
}

async function faceitGet(path) {
  const { apiKey } = await getSettings();
  if (!apiKey) throw new Error('Dodaj FACEIT API Key w ustawieniach Volfix.');
  const response = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${apiKey}`, Accept: 'application/json' }
  });
  if (response.status === 401 || response.status === 403) throw new Error('FACEIT odrzucił klucz API. Sprawdź klucz i jego uprawnienia.');
  if (response.status === 404) throw new Error('Nie znaleziono gracza lub danych.');
  if (response.status === 429) throw new Error('Limit zapytań API został osiągnięty. Spróbuj za chwilę.');
  if (!response.ok) throw new Error(`FACEIT API: błąd HTTP ${response.status}.`);
  return response.json();
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== 'VOLFIX_API') return;
  (async () => {
    try {
      const nickname = String(message.nickname || '').trim();
      if (!nickname || nickname.length > 50) throw new Error('Wpisz poprawny nick FACEIT.');
      const player = await faceitGet(`/players?nickname=${encodeURIComponent(nickname)}&game=cs2`);
      const id = player.player_id;
      if (!id) throw new Error('API nie zwróciło identyfikatora gracza.');
      const [stats, history] = await Promise.allSettled([
        faceitGet(`/players/${encodeURIComponent(id)}/stats/cs2`),
        faceitGet(`/players/${encodeURIComponent(id)}/history?game=cs2&offset=0&limit=10`)
      ]);
      sendResponse({ ok: true, player, stats: stats.status === 'fulfilled' ? stats.value : null,
        history: history.status === 'fulfilled' ? history.value : null,
        warnings: [stats, history].filter(x => x.status === 'rejected').map(x => x.reason?.message || 'Nie udało się pobrać części danych.') });
    } catch (error) { sendResponse({ ok: false, error: error.message || 'Nieznany błąd.' }); }
  })();
  return true;
});
