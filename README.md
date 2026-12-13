# Volfix Faceit — Chrome Extension v1.0.0

A Manifest V3 starter extension for FACEIT with a dark violet interface, local settings, a FACEIT Data API player lookup (CS2), and an on-page companion panel.

## Install in Chrome
1. Download and unzip `Volfix-Faceit-v1.0.0.zip`.
2. Open `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extracted `volfix-faceit` folder.
5. Open the extension and go to Settings.

## Configure FACEIT API
1. Sign in at https://developers.faceit.com/.
2. Create an App in App Studio and generate a suitable Client-side API key.
3. Paste it into Volfix Settings and save.
4. Use the player lookup in the extension popup.

The extension stores the key in `chrome.storage.local`. A client-side key is visible to the browser user; restrict it in FACEIT App Studio where possible. Do not share it publicly. For a public release, use a small backend to protect server-side credentials.

## Included now
- Chrome Manifest V3 package.
- Popup dashboard and settings page.
- Local API key and module-toggle settings.
- FACEIT CS2 player lookup, player profile, lifetime stats, and recent match history request.
- Floating Volfix panel on FACEIT pages.
- Dark violet responsive UI.

## Planned / not yet implemented
- Full map/veto intelligence, lobby comparison and win-probability model.
- Automatic ready/accept actions (must be designed against FACEIT's rules and tested).
- Advanced profile visuals, overlays, and third-party integrations.
- Full feature parity with Repeek, Mappio, Lobby King, Forecast, Tapit.gg and FACEIT Visuals. This project does not copy their proprietary code or bypass their access controls.

## Notes
- The extension has not been validated against every live FACEIT page state or API response. Treat this as a functional starter build, not a guarantee of 100% compatibility.
- API availability, scopes, quotas and terms are controlled by FACEIT.
