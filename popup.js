const $ = id => document.getElementById(id);
$('settings').addEventListener('click', () => chrome.runtime.openOptionsPage());
chrome.storage.local.get(['apiKey'], data => {
  $('api-state').textContent = data.apiKey ? 'API: klucz zapisany lokalnie' : 'API: nie skonfigurowano';
  $('status').textContent = data.apiKey ? 'Gotowe. Wpisz nick gracza, aby pobrać dane.' : 'Dodaj FACEIT API Key w ustawieniach, aby pobierać prawdziwe dane.';
});
function metric(stats, keys) {
  const s = stats?.lifetime || stats || {};
  for (const k of keys) if (s[k] !== undefined) return s[k];
  return '—';
}
$('search').addEventListener('click', async () => {
  const nickname = $('nickname').value.trim();
  $('result').classList.add('hidden');
  if (!nickname) { $('status').textContent = 'Wpisz nick gracza.'; return; }
  $('search').disabled = true; $('search').textContent = '...'; $('status').textContent = 'Pobieranie danych z FACEIT API…';
  chrome.runtime.sendMessage({ type: 'VOLFIX_API', nickname }, response => {
    $('search').disabled = false; $('search').textContent = 'ANALIZUJ';
    if (chrome.runtime.lastError) { $('status').textContent = chrome.runtime.lastError.message; return; }
    if (!response?.ok) { if (response?.error?.includes('Dodaj FACEIT API Key')) { $('status').textContent = 'TRYB DEMO — dane poniżej są przykładowe, nie pochodzą z FACEIT.'; $('result').innerHTML = `<div class="player-head"><div class="logo">V</div><div><b>${escapeHtml(nickname)}</b><small>DEMO PROFILE · CS2</small></div></div><div class="metrics"><div><small>ELO</small><b>1 842</b></div><div><small>K/D</small><b>1.18</b></div><div><small>WIN RATE</small><b>56%</b></div></div><div class="mini-note">To wyłącznie podgląd interfejsu. Dodaj własny klucz API, aby pobierać prawdziwe statystyki.</div>`; $('result').classList.remove('hidden'); return; } $('status').textContent = response?.error || 'Nie udało się pobrać danych.'; return; }
    const p = response.player, st = response.stats?.lifetime || {};
    $('status').textContent = response.warnings?.length ? `Profil pobrany. ${response.warnings.join(' ')}` : 'Profil pobrany pomyślnie.';
    $('result').innerHTML = `<div class="player-head"><img src="${safeUrl(p.avatar)}" alt=""><div><b>${escapeHtml(p.nickname || nickname)}</b><small>LEVEL ${escapeHtml(p.games?.cs2?.skill_level ?? '—')} · ELO ${escapeHtml(p.games?.cs2?.faceit_elo ?? '—')}</small></div></div><div class="metrics"><div><small>K/D</small><b>${escapeHtml(metric(response.stats,['Average K/D Ratio','K/D Ratio']))}</b></div><div><small>WIN RATE</small><b>${escapeHtml(metric(response.stats,['Win Rate %','Win Rate']))}${metric(response.stats,['Win Rate %','Win Rate'])==='—'?'':'%'}</b></div><div><small>HS %</small><b>${escapeHtml(metric(response.stats,['Headshots %','Average Headshots %']))}</b></div></div><div class="mini-note">Dane pochodzą z FACEIT Data API. Brakujące statystyki mogą nie być udostępniane przez API.</div>`;
    $('result').classList.remove('hidden');
  });
});
function escapeHtml(v) { return String(v ?? '—').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function safeUrl(v) { try { const u = new URL(v); return ['https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } }
