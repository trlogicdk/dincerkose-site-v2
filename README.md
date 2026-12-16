# dincerkose.com – Version 2 (nicht veröffentlicht)

Statische Website (HTML/CSS/JS, kein Build-Schritt beim Hoster, keine Anfragen an Dritte).
Läuft offline: `index.html` im Browser öffnen genügt. Sprache DE/EN/TR über die Umschaltung oben rechts;
die Sprache wird beim Seitenwechsel über `?lang=` mitgenommen.

**Dieses Repository ist mit keinem Hoster verbunden.** Die Live-Website kommt weiterhin aus
`trlogicdk/dincerkose-site`. Dieses Repository nicht mit Cloudflare Pages verbinden, solange die
Punkte unten nicht erledigt sind – auch Vorschau-Deployments von Nebenzweigen wären öffentlich erreichbar.

## Seiten

| Datei | Inhalt |
| --- | --- |
| `index.html` | Startseite: Ablauf, Grundsätze, DCMA-Check, Beispielberichte, Weiterbildung, Profil, Kontakt |
| `leistungen.html` | 14 nummerierte Leistungen (L-01 … L-14), jeweils als kurzer Einzelauftrag, in drei Bereichen: Terminplanung, Verzögerung/Nachträge, Werkzeuge/Weiterbildung |
| `transparenz.html` | Preise mit Obergrenze, Datentabelle, Konfliktprüfung, Reproduzierbarkeit |
| `beispiele.html` | Übersicht der Beispielberichte (fiktives Projekt „Wohnanlage Lindenhof“) |
| `bericht-terminplan.html` | Beispiel: Terminplan-Gesundheitsbericht (DCMA-14) |
| `bericht-windows.html` | Beispiel: Windows-Analyse mit Zwischenschritt |
| `bericht-claim-check.html` | Beispiel: Claim-Check (Ergebnis „gemischt“) |
| `dcma.html`, `impressum.html`, `datenschutz.html` | wie bisher, Navigation angepasst |

## Texte ändern

Die Seiten oben (außer DCMA, Impressum, Datenschutz) werden aus `tools/` erzeugt. Jeder Text steht dort
einmal als Tripel `(deutsch, englisch, türkisch)`.

```
python3 tools/build_pages.py
```

schreibt die `.html`-Dateien und die passenden `i18n-*.js`. Die erzeugten Dateien nicht von Hand ändern.
Gemeinsame Texte (Navigation, Formular, Fußzeile) stehen in `script.js`.

## Vor dem Veröffentlichen – Checkliste

Alle offenen Stellen sind auf den Seiten **gelb markiert** (`class="placeholder"`).

- [ ] **Rückmeldung des Arbeitgebers** zur Leistungsübersicht abwarten; falls Einwände, betroffene Leistungen in
      `tools/p_services.py` und `tools/p_transparency.py` entfernen.
- [ ] **„Im Aufbau“-Hinweis entfernen:** `BANNER` in `tools/sitebuild.py` leeren und den Block
      `<div class="construction">` in `dcma.html`, `impressum.html`, `datenschutz.html` löschen.
- [ ] **Richtwerte einblenden:** `SHOW_PRICES = True` in `tools/p_transparency.py` (Werte prüfen, Stundensatz 190 €; Darstellung als Stundensatz + typische Stunden erwägen).
- [ ] **`X-Robots-Tag`-Zeile in `_headers` löschen.**
- [ ] **Indexierung wieder erlauben:** `ROBOTS` in `tools/sitebuild.py` leeren, `<meta name="robots" content="noindex, nofollow">`
      in den drei festen Seiten löschen, `robots.txt` auf `Allow: /` mit Sitemap zurücksetzen.

- [ ] **Arbeitgeber/Compliance:** Beratungsleistungen erst veröffentlichen, wenn die Nebentätigkeit geklärt ist
      (bisherige Live-Seite nennt bewusst nur Weiterbildung und kostenlose Werkzeuge).
- [ ] **Preise** in `tools/p_transparency.py` eintragen (Vorprüfung, Stundensatz, Monatspauschale, Kurse).
- [ ] **Umsatzsteuer-Hinweis** prüfen (Kleinunternehmer § 19 UStG – gilt nur, solange die Umsatzgrenzen eingehalten sind).
- [ ] **Datentabelle** festlegen: Speicherort und Löschfristen für Projektunterlagen.
- [ ] **KI-Werkzeuge:** entscheiden und offenlegen, ob/wie KI bei Kundendaten eingesetzt wird
      (Anbieter, Serverstandort, nur mit schriftlicher Zustimmung, nur anonymisiert).
- [ ] **Datenschutzerklärung** um die Verarbeitung von Projektunterlagen im Auftrag ergänzen (ggf. AVV-Muster).
- [ ] **Berufshaftpflicht** für Beratungsleistungen klären; ggf. im Impressum angeben.
- [ ] **Profiltext** in `tools/p_index.py` ergänzen – nur belegbare Angaben; Berufsbezeichnung „Ingenieur“
      nur verwenden, wenn die Anerkennung in Deutschland vorliegt.
- [ ] `sitemap.xml`: Datum `lastmod` auf den Veröffentlichungstag setzen.
- [ ] Bekannte Einschränkung offline: Die Schaltfläche „Beispieldatei laden“ im DCMA-Check braucht einen Webserver
      (Browser blockieren `fetch` bei `file://`). Eigene Dateien funktionieren offline.

## Drittsoftware

- `cpm-engine.js` – [cpp-cpm-engine](https://github.com/danafitkowski/cpp-cpm-engine) v2.10.15 (Tag v2.10.15, Commit 3979af8),
  unverändert übernommen. © Dana Fitkowski / Critical Path Partners, MIT-Lizenz (`licenses/cpp-cpm-engine-LICENSE.txt`).
- Die Beispielberichte wurden mit cpp-cpm-engine v2.10.13 und cpp-critical-path-validator nachgerechnet.
- Aufbau (kostenlose Prüfung → Vorprüfung mit Obergrenze → Analyse, offene Preise und Datentabelle) ist an
  gängige Praxis forensischer Terminplanberater angelehnt; Texte, Gestaltung und Beispielprojekt sind eigen.
