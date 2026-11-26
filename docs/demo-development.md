# Aktive öffentliche Demo entwickeln

## Arbeitsgrundlage

`demo/` ist die versionierte Arbeitskopie der öffentlichen Demo. Sie wurde aus dem vollständigen, geprüften Snapshot `releases/demo-2026-11-26/demo/` angelegt. Künftige Demo-Änderungen erfolgen in `demo/`; der datierte Release-Snapshot und seine Nachweise bleiben unverändert.

Die Dateien der Anwendung in der Repository-Wurzel gehören weiterhin zur älteren Server-Grundlage. Fachlich gemeinsame kleine Änderungen werden dort gezielt berücksichtigt. Die Demo darf nicht pauschal über diese Serverdateien kopiert werden. Es gibt weiterhin keinen Build-Schritt und keine zusätzlichen Paketabhängigkeiten.

Der mitgeführte Datenbestand ist der bereits öffentliche Fungi-Snapshot vom 20. November 2026: 61 Begriffe, 343 Termeinträge, sieben Inhaltssprachen und 24 Bilder. Die Demo benötigt keine lokale FileMaker-Konfiguration.

## Lokale Ansicht

Die Demo benötigt HTTP und den Pfad `/demo/`. Ein lokaler statischer Server aus der Repository-Wurzel genügt, zum Beispiel:

```sh
python3 -m http.server 8001 --bind 127.0.0.1 --directory .
```

Danach `http://127.0.0.1:8001/demo/?ui=de&source=de-DE&target=en-US` öffnen. Für die englische Oberfläche `ui=en` verwenden. Dieser Entwicklungsserver ist nur für den eigenen Rechner gedacht; eine öffentliche Bereitstellung umfasst ausschließlich den Inhalt von `demo/`.

In der verwendeten Arbeitsumgebung konnte der bereitgestellte Browser die interne Vorschau am 26. November nicht erreichen; dieser lokale Zugang ist weiterhin nicht als funktionierend bestätigt. Die reale Browserabnahme der neuen Ergebnisübersicht wurde später über eine temporäre Kopie auf dem bestehenden Hetzner-Webhosting nachgeholt. Deren fünf neue Laufzeitdateien wurden zuvor bytegenau mit dem vorbereiteten Paket verglichen. Nach der Veröffentlichung wurde auch die Live-Demo geprüft.

Die temporäre Prüfkopie wurde anschließend in den bestehenden privaten Bereich verschoben; ihre vorherige öffentliche URL lieferte um **22:17:37 Uhr MEZ HTTP 404**. Sie ist kein dauerhaft eingerichteter zusätzlicher Entwicklungszugang. Nachweise: [Browserprüfung](verification/result-summary-browser-2026-11-26.json) und [öffentlicher Dateiabgleich einschließlich Aufräumen](verification/result-summary-postpublish-2026-11-26.json).

## Prüfen

Die normale Testsuite bleibt unter `tests/unit/`. Der fokussierte Test `mining-result-summary.test.js` lädt den tatsächlichen Demo-Datenbestand, führt die tatsächlichen Erkennungs- und Darstellungsfunktionen aus und ersetzt ausschließlich DOM und Sanitizer für die Node-Prüfung.

```sh
node --test tests/unit/mining-result-summary.test.js
node --test tests/unit/*.test.js
```

Veröffentlichte Daten und historische Nachweise werden bei diesen Tests nicht neu geschrieben. Browserdarstellung, DOMPurify im Browser, tatsächliche Screenreader-Ausgabe und Browserdownloads benötigen ihre eigenen gezielten Sicht- beziehungsweise Funktionsprüfungen.

Für den Abschluss vom 26. November sind **260 von 260 automatisierten Tests einschließlich zwölf gezielter Tests** dokumentiert. Die echte Browserprüfung bei **1348 CSS-Pixeln Breite** bestätigte Deutsch und Englisch, Inspector und Übersetzungshilfe, die neue Zusammenfassung und die Agenda. In der identischen Prüfkopie wurden außerdem Einzelfall, leeres Ergebnis, Text löschen sowie die Zusammenfassung nach dem tatsächlichen DOMPurify-Durchlauf und ihre ARIA-Zuordnung geprüft; anschließend folgte der Live-Smoke-Test beider Sprachen und Modi.

**Offene Prüfgrenzen:** Eine reale schmale Ansicht bei 320/375 Pixeln wurde trotz ursprünglicher Planung nicht erreicht. Die versuchten Zoomtasten änderten die gemessene CSS-Breite nicht; sie gelten deshalb nicht als Schmaltest. Auch die tatsächliche Screenreader-Ausgabe bleibt ungeprüft. Die Veröffentlichung wurde mit diesen ausdrücklich benannten Grenzen vorgenommen. Die statische Prüfung der flexiblen Breite und des Textumbruchs ist kein Ersatz für eine mobile Sichtprüfung. Einzelheiten stehen im [Browserbeleg](verification/result-summary-browser-2026-11-26.json).

## Veröffentlichung einer Änderung

Eine Arbeitskopie ist noch keine Veröffentlichung. Für eine Bereitstellung zuerst die Änderung gegen den dann aktuellen öffentlichen Stand abgleichen, neue importierte Module vor den darauf zugreifenden Controllern bereitstellen und danach Dateien und betroffene Abläufe prüfen. Datierte historische Releases werden dabei nicht nachträglich verändert.

Beim Abschluss der Ergebnisübersicht und Agenda am 26. November wurden genau fünf Laufzeitdateien aus `demo/` aktiviert. Der öffentliche HTTPS-Abgleich um **22:15:28 Uhr MEZ** bestätigte ihre vorgesehenen Prüfsummen; alle 74 Prüfsummeneinträge des historischen Releases blieben gültig. Der Funktions- und Agenda-Stand ist im bestätigten GitHub-Commit `4178e3f283db2e533acc6524fe0e378f1156301d` enthalten. Die abschließende Dokumentation führt den tatsächlichen Veröffentlichungsstand und die verbliebenen Prüfgrenzen getrennt fort.
