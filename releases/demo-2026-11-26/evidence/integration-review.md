# Integrationsprüfung der Evaluations-Demo

**Ergebnis: PASS — 17 von 17 Prüfungen bestanden.**

Geprüft am 2026-11-26T15:32:52.394Z mit Node v24.22.3.

## Ergänzende Absicherung der Hinweisinitialisierung

Nach dem oben dokumentierten Integrationslauf wurde ausschließlich die Initialisierung des neuen Rückmeldungsbereichs in `demo.js` gegen einen gemischten Veröffentlichungsstand abgesichert. Die vollständige neue Initialisierung einschließlich der deutschen/englischen Hinweistexte liegt unter `if (developmentChanges)`; `developmentChanges` wird über `#demo-development-changes` gesucht. Fehlt dieser Bereich im bisherigen HTML, wird nur die neue Hinweisinitialisierung ausgelassen. Die weitere Demo-Initialisierung wird nicht durch einen Zugriff auf fehlende Elemente abgebrochen.

**Zusätzliche gezielte Prüfung: PASS — 4 von 4 VM-Proben bestanden.** Die Proben verwenden die tatsächlichen IDs des bisherigen und neuen HTML:

| HTML-Stand mit neuer JavaScript-Datei | Sprache | Ergebnis |
| --- | --- | --- |
| Bisheriges HTML ohne neuen Rückmeldungsbereich | Deutsch | BESTANDEN |
| Bisheriges HTML ohne neuen Rückmeldungsbereich | Englisch | BESTANDEN |
| Neues HTML mit Rückmeldungsbereich | Deutsch | BESTANDEN |
| Neues HTML mit Rückmeldungsbereich | Englisch | BESTANDEN |

`node --check` für die ergänzte Datei war ebenfalls erfolgreich. SHA-256 von `demo/demo.js`: `6c96ada400635c049a29c97fa58b634da682c29ac2b8a303fc38f8a91b2bc58b`.

Die folgenden 17 Integrationsprüfungen und `integration-results.json` dokumentieren den ursprünglichen Teststand. Sie wurden wegen dieser einzelnen Hinweisabsicherung nicht breit wiederholt. Die vier Übergangsproben ergänzen diesen Stand und ersetzen keine Prüfung einer vollständig veröffentlichten Website.

## Daten und Methode

Kandidat: `/workspace/scratch/8742fb87ea3f/work/flashterm-stage/outputs/evaluation-20261126/demo`. Unveränderte öffentliche Referenz: `/workspace/scratch/8742fb87ea3f/work/flashterm-stage/outputs/evaluation-20261126/reference-demo`.

Publication `BACKSTAGE-8d6a1176-bfe1-462d-a889-b72babb12758`, veröffentlicht 2026-11-20T22:03:16.265Z; 61 Konzepte, 343 Termeinträge, 7 Sprachen, 24 Bilder. Die Publication und Bilder stimmen bytegenau mit der öffentlichen Referenz überein.

SHA-256 der Publication: `a9b4b40591ccc244a07c5c973d2bb5f8e3282764fa930a6c5336563607adfb07`.

Die Prüfung lädt die echten Module und den vollständigen Publication-Datensatz. Die vorhandenen Funktionen für Sprachauswahl, Mining und JSON/CSV/Excel-Export werden unverändert aus flashterm.js ausgeführt. Browser-Downloads werden im Arbeitsspeicher aufgefangen; CSV und Excel werden mit der tatsächlich mitgelieferten XLSX-Bibliothek gelesen. Die DOM-Anzeige selbst wird nicht ausgeführt.

## Evaluationstexte

Die Texte entsprechen den Literalen firstText und secondText aus tests/unit/term-mining.test.js. Verwendet wird der gesamte veröffentlichte Sprachbestand; es werden keine künstlichen Termlisten eingeschränkt.

| Text | Kandidat: Fundstellen | Bevorzugt | Alternativ | Öffentliche Referenz | Benennungen im Kandidaten |
|---|---:|---:|---:|---:|---:|
| Text 1 | 6 | 4 | 2 | 3 | 2 |
| Text 2 | 3 | 2 | 1 | 0 | 2 |

Diese Ergebnisse gelten sowohl für Inspector mit Deutsch/Englisch als auch für die Übersetzungshilfe mit Deutsch als Ausgangssprache. Fundstellen sind Textpositionen; der Ergebniszähler der Oberfläche zählt unterschiedliche Benennungen. Kräuterseitlinge und Königsausternpilzes werden dem veröffentlichten Konzept 100001 mit unverändertem Status zugeordnet. Die Kontextausschnitte behalten die vollständig flektierten Originalwörter.

## Sprachen und Gruppierung

- „pleurote du panicaut brun“ wird kleingeschrieben erkannt, ebenso die Großschreibung. Sowohl Referenz als auch Kandidat liefern zwei Fundstellen im französischen Text; dies ist kein neu behobener Fehler.
- Inspector berücksichtigt beide ausgewählten Sprachen. Französisch wird auch als zweite Sprache erkannt. Die Übersetzungshilfe prüft ausschließlich die Ausgangssprache.
- Der gemischte Deutsch/Englisch-Text ergibt im Inspector 10 sprachbezogene Rohzuordnungen, nach Gruppierung 7 Fundstellen in 6 Zeilen. Spore/spore behält beide Sprachvarianten, zählt die zwei vorhandenen Textpositionen einmal und ordnet Pilzspore/fungal spore korrekt zu. Pleurotus eryngii wird ebenfalls einmal pro Textposition gezählt.
- Derselbe Text ergibt in der Übersetzungshilfe fünf deutsche Fundstellen in vier Zeilen. Rein englische Benennungen werden nicht als zusätzliche Treffer übernommen; die bevorzugten englischen Zielterme stammen aus derselben Publication.

## Export

Für beide Evaluationstexte, den gemischten Text und Französisch wurden die tatsächlichen JSON-, CSV- und Excel-Exportfunktionen ausgeführt. Geprüft wurden Zeilenanzahl, Fundstellenzahl, Terminologiestatus und die Zuordnung der bevorzugten Benennungen zu Sprachen. Der Excel-Bericht verwendet dieselbe Fundstellensumme. Der Inspector exportiert gruppierte Benennungen und bewahrt beide Sprachen; die Übersetzungshilfe exportiert die Vorzugsbenennung der Zielsprache.

**Die bestehenden Exportformate enthalten Fundstellenzahlen, keine einzelnen Textkoordinaten oder vollständigen Kontextausschnitte.** Die Übereinstimmung der Zahlen mit den ursprünglichen Textpositionen wurde geprüft.

## Dateien und Importpfade

24 erreichbare ES-Module und 28 statische Importkanten wurden mit dem JavaScript-Modulparser geprüft. Alle Ziele sind lokal vorhanden, einschließlich src/app/search-ranking.js; auch die Skriptquellen aus index.html sind vorhanden.

Der bedingte Import von filemaker-api.js gehört zum inaktiven FileMaker-Zweig. Die aktive Quelle ist snapshot, weshalb dieser öffentliche 404-Pfad für diese Referenz nicht benötigt wird.

Unterschiede der Kandidatenkopie zur Referenz:

- `demo.css`: geändert.
- `demo.js`: geändert.
- `flashterm.js`: geändert.
- `index.html`: geändert.
- `json/translations.json`: geändert.
- `src/app/search-ranking.js`: ergänzt.
- `src/app/term-mining.js`: geändert.

## Einzelprüfungen

- BESTANDEN: Publication und Referenzintegrität.
- BESTANDEN: Statische Imports einschließlich search-ranking.js.
- BESTANDEN: Evaluationstexte entsprechen den vorhandenen Unit-Tests.
- BESTANDEN: firstText: tatsächliche Publication, Inspector und Übersetzungshilfe.
- BESTANDEN: secondText: tatsächliche Publication, Inspector und Übersetzungshilfe.
- BESTANDEN: Französisch: Klein-/Großschreibung und ausgewählte Sprachen.
- BESTANDEN: Inspector: beide Sprachen, gleiche Benennungen und alle Status.
- BESTANDEN: Übersetzungshilfe: nur Ausgangssprache, Zielterme aus Publication.
- BESTANDEN: Exportgleichheit: Text 1 / Inspector.
- BESTANDEN: Exportgleichheit: Text 2 / Inspector.
- BESTANDEN: Exportgleichheit: Text 1 / Übersetzungshilfe.
- BESTANDEN: Exportgleichheit: Text 2 / Übersetzungshilfe.
- BESTANDEN: Exportgleichheit: Gemischt / Inspector.
- BESTANDEN: Exportgleichheit: Gemischt / Übersetzungshilfe.
- BESTANDEN: Exportgleichheit: Französisch / Übersetzungshilfe.
- BESTANDEN: Verbindung zu Anzeige/Fundstellen und Suche.
- BESTANDEN: Kandidat und Referenz durch Prüfung unverändert.

## Wiederholen

```bash
node /workspace/scratch/8742fb87ea3f/work/flashterm-stage/outputs/evaluation-20261126/verification/verify-demo-integration.mjs
```

Optionale Pfade: --candidate, --reference und --repo. Der benötigte Node-Modulparser wird durch einen einmaligen Neustart mit --experimental-vm-modules aktiviert. Es werden keine Pakete installiert und keine Netzwerkzugriffe ausgeführt. Das Skript schreibt ausschließlich integration-results.json und diesen Bericht in das Verzeichnis verification.

Die vollständigen Eingabetexte, Originalfundstellen, Exportzeilen, Hashes und Importkanten stehen in integration-results.json. Vor und nach der Prüfung werden sämtliche Dateien der Kandidatenkopie und der Referenz gehasht.

## Prüfgrenze

Diese Prüfung bestätigt Datenfluss und Exporte der Kandidatenkopie. Eine Browserprüfung von Darstellung, Moduswechsel, Zwischenablage und Downloadbedienung bleibt davon getrennt. Die ergänzten deutschen Endungsregeln sind begrenzt und ersetzen keine vollständige Morphologie.
