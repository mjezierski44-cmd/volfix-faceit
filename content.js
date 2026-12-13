(async () => {
  const settings = await chrome.storage.local.get(['modules']);
  if (settings.modules?.visuals === false || document.getElementById('volfix-launcher')) return;
  const launcher = document.createElement('button');
  launcher.id = 'volfix-launcher'; launcher.type = 'button'; launcher.innerHTML = '<span class="vf-mark">V</span><span>VOLFIX</span><span class="vf-live">●</span>';
  const panel = document.createElement('section'); panel.id = 'volfix-panel'; panel.hidden = true;
  panel.innerHTML = `<header><div class="vf-brand"><b>VOLFIX <i>FACEIT</i></b><small>YOUR MATCH. YOUR EDGE.</small></div><button id="vf-close" aria-label="Zamknij">×</button></header><div class="vf-content"><div class="vf-welcome"><small>COMPANION PANEL</small><h2>Witaj w <em>Volfix.</em></h2><p>Twoje narzędzia FACEIT w jednym miejscu.</p></div><div class="vf-shortcuts"><div><b>01</b><strong>Player stats</strong><small>Profil i forma</small></div><div><b>02</b><strong>Map intel</strong><small>Analiza map</small></div><div><b>03</b><strong>Lobby tools</strong><small>Ocena lobby</small></div><div><b>04</b><strong>Forecast</strong><small>Prognozy meczowe</small></div></div><div class="vf-callout">Otwórz rozszerzenie Volfix z paska Chrome, aby wyszukać gracza i skonfigurować API.</div><a href="https://developers.faceit.com/" target="_blank" rel="noreferrer">FACEIT Developer Portal ↗</a></div>`;
  document.body.append(launcher, panel);
  launcher.addEventListener('click', () => { panel.hidden = !panel.hidden; launcher.classList.toggle('vf-open', !panel.hidden); });
  panel.querySelector('#vf-close').addEventListener('click', () => { panel.hidden = true; launcher.classList.remove('vf-open'); });
})();
