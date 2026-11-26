# dincerkose.com

Statische Website (HTML/CSS/JS, kein Build-Schritt). Bereitstellung über Cloudflare Pages.

- `index.html` – Startseite
- `dcma.html`, `dcma-core.js`, `dcma-app.js` – kostenloser DCMA-14-Check (läuft vollständig im Browser)
- `impressum.html`, `datenschutz.html` – Rechtliches
- `_headers` – Sicherheits-Header für Cloudflare Pages

Cloudflare-Pages-Einstellungen: Framework „None“, Build-Befehl leer, Ausgabeverzeichnis `/`.

## Drittsoftware

- `cpm-engine.js` – [cpp-cpm-engine](https://github.com/danafitkowski/cpp-cpm-engine) v2.10.15 (Tag v2.10.15, Commit 3979af8), unverändert übernommen. © Dana Fitkowski / Critical Path Partners, MIT-Lizenz (`licenses/cpp-cpm-engine-LICENSE.txt`). Wird für DCMA-Kriterium 12 (Critical Path Test) lokal im Browser ausgeführt. Ab v2.10.15 liest die Engine leere Zeitabstände älterer P6-Exporte selbst als 0 (Issue #17).
