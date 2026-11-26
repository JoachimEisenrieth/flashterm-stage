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

In der verwendeten Arbeitsumgebung konnte der bereitgestellte Browser die interne Vorschau am 26. November nicht erreichen. Die lokale Browser-Sichtprüfung der neuen Ergebnisübersicht ist deshalb ausdrücklich noch offen. Das ist keine Aussage über die Erreichbarkeit der öffentlichen Demo.

## Prüfen

Die normale Testsuite bleibt unter `tests/unit/`. Der fokussierte Test `mining-result-summary.test.js` lädt den tatsächlichen Demo-Datenbestand, führt die tatsächlichen Erkennungs- und Darstellungsfunktionen aus und ersetzt ausschließlich DOM und Sanitizer für die Node-Prüfung.

```sh
node --test tests/unit/mining-result-summary.test.js
node --test tests/unit/*.test.js
```

Veröffentlichte Daten und historische Nachweise werden bei diesen Tests nicht neu geschrieben. Browserdarstellung, DOMPurify im Browser, tatsächliche Screenreader-Ausgabe und Browserdownloads benötigen ihre eigenen gezielten Sicht- beziehungsweise Funktionsprüfungen.

## Veröffentlichung einer Änderung

Eine Arbeitskopie ist noch keine Veröffentlichung. Für eine Bereitstellung zuerst die Änderung gegen den dann aktuellen öffentlichen Stand abgleichen, neue importierte Module vor den darauf zugreifenden Controllern bereitstellen und danach Dateien und betroffene Abläufe prüfen. Datierte historische Releases werden dabei nicht nachträglich verändert.
