const key = document.getElementById('apiKey');
const status = document.getElementById('saveStatus');
chrome.storage.local.get(['apiKey','modules'], data => {
  key.value = data.apiKey || '';
  document.querySelectorAll('[data-module]').forEach(el => { if (data.modules && data.modules[el.dataset.module] !== undefined) el.checked = !!data.modules[el.dataset.module]; });
});
document.getElementById('toggleKey').addEventListener('click', e => { key.type = key.type === 'password' ? 'text' : 'password'; e.target.textContent = key.type === 'password' ? 'POKAŻ' : 'UKRYJ'; });
document.getElementById('save').addEventListener('click', async () => {
  const modules = {}; document.querySelectorAll('[data-module]').forEach(el => modules[el.dataset.module] = el.checked);
  await chrome.storage.local.set({ apiKey: key.value.trim(), modules });
  status.textContent = 'Zapisano ustawienia ✓';
  setTimeout(() => status.textContent = 'Zmiany zapisują się lokalnie.', 2500);
});
