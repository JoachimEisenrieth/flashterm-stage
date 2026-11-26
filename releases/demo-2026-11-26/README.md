# Öffentliche flashterm-Demo vom 26. November 2026

Diese Ablage hält die nach der fachlichen Evaluierung veröffentlichte Demo vollständig fest. Sie enthält die tatsächlichen öffentlichen Laufzeitdateien, den öffentlichen Fungi-Datenbestand und alle zugehörigen Bilder. Die Dateien unter `demo/` sind bytegenaue Kopien des geprüften Veröffentlichungspakets.

## Bestätigter Veröffentlichungsstand

- Öffentlicher Einstieg: <https://www.flashterm.eu/demo/?ui=de&source=de-DE&target=en-US>
- Funktionsstand: 26. November 2026.
- Abgleich der sieben ausgetauschten beziehungsweise ergänzten Dateien: 26. November 2026, 17:25:57 Uhr MEZ; Ergebnis **PASS**.
- Datenstand: 20. November 2026; 61 Begriffe, 343 Termeinträge, sieben Inhaltssprachen und 24 Bilder.

Der Veröffentlichungsabgleich ist in [`evidence/postpublish.json`](evidence/postpublish.json) festgehalten. Er belegt den damaligen Stand; das Archiv führt keinen neuen Online-Abgleich aus und veröffentlicht selbst nichts.

## Inhalt und Wiederherstellbarkeit

| Pfad | Inhalt |
| --- | --- |
| `demo/` | Vollständige öffentliche Demo: 61 Dateien, 7.745.035 Bytes, einschließlich Daten, Bildern und der drei mitgelieferten Bibliotheken. |
| `previous/` | Die sechs ersetzten Dateien vor der heutigen Veröffentlichung. Die neue Suchrangfolge-Datei hatte keinen Vorgänger. |
| `changed-files.json` | Die sieben Änderungen mit ihren Vorher-/Nachher-Prüfsummen. |
| `file-manifest.json` | Pfad, Größe und SHA-256 jeder der 61 enthaltenen Demo-Dateien. |
| `SHA256SUMS` | Prüfsummen der Demo, der sechs Vorgängerdateien, der Manifeste und der historischen Nachweise. |
| `evidence/` | Unverändert übernommene Vorbereitungs-, Integrations- und Veröffentlichungsnachweise. |

Der Snapshot ist vollständig; für die Wiederherstellung seines Inhalts werden weder der heutige Webhost noch ignorierte `outputs/`-Dateien benötigt. Es handelt sich ausschließlich um den bereits öffentlichen Demo-Bestand. Lokale FileMaker-Konfigurationen, Zugangsdaten und Kundeneinstellungen sind nicht enthalten. `demo-settings.js` enthält die öffentlichen Snapshot-Pfade und die anfängliche Sprachauswahl.

Zeilenenden und bereits vorhandene Leerzeichen in den archivierten Originaldateien bleiben erhalten. Die dadurch sichtbaren historischen Whitespace-Hinweise sind im Abschlussnachweis vermerkt; eine Formatierung würde die veröffentlichten Prüfsummen verändern.

Die Anwendungsdateien in der Repository-Wurzel basieren weiterhin auf dem älteren Server-Arbeitsstand `ad45804` mit den gezielt übernommenen heutigen Änderungen. Sie sind nicht mit dieser öffentlichen Demo identisch. Der datierte Snapshot darf deshalb nicht pauschal über die Repository-Wurzel kopiert werden. Künftige Weiterentwicklung der Demo beginnt mit einer Arbeitskopie dieses Snapshots; das datierte Archiv bleibt erhalten.

## Enthaltene fachliche Änderungen

- Ausgewählte deutsche Plural- und Genitivformen werden erkannt; ausdrücklich hinterlegte Benennungen haben Vorrang vor abgeleiteten Formen.
- Die Suche ordnet genaue Treffer vor Anfangs- und Enthalten-Treffern ein und hält passende Benennungen desselben Begriffs zusammen.
- Überholte Begriffsabrufe verdrängen keine später gewählte Ansicht. Eingabetext und Sprachpaar bleiben bei Moduswechseln erhalten.
- Der sichtbare Name lautet „Übersetzungshilfe / Translation aid“. Die Beschreibung erklärt, dass keine vollständigen Texte übersetzt werden.
- Ein aufklappbarer Entwicklungsstand lädt über den bestehenden Kontaktweg zu Rückmeldungen ein und benennt die Grenzen der Erkennung.
- Die bereits vorhandenen Demo-Funktionen einschließlich des zweisprachigen Inspectors und der gemeinsamen Gruppierung für Anzeige und Export sind enthalten.

## Nachweise richtig lesen

Die historischen Unterlagen dokumentieren 248 Stage-Tests, sechs Demo-Navigationstests und 17 Integrationsprüfungen. Anschließend wurde die Initialisierung des Rückmeldungsbereichs gegen einen vorübergehenden Mischstand aus alter HTML-Datei und neuer JavaScript-Datei abgesichert. Dafür sind vier zusätzliche gezielte VM-Proben und eine Syntaxprüfung dokumentiert.

Die gesonderte [Abschlussprüfung](evidence/git-close-verification.json) dokumentiert die erneut ausgeführten 248 Stage-Tests, Syntax- und JSON-Prüfungen sowie die Bytegleichheit des vollständigen Snapshots und die Wiederherstellbarkeit der vorherigen 60 Laufzeitdateien. Diese lokale Prüfung ist keine erneute Veröffentlichung.

`evidence/integration-results.json` hält den ursprünglichen Integrationslauf fest. Sein damaliger `demo.js`-Hash unterscheidet sich deshalb vom endgültigen Veröffentlichungsstand. Der endgültige Hash steht in `changed-files.json`, `file-manifest.json` und `evidence/postpublish.json`; die zeitliche Abfolge ist im Integrationsbericht erläutert. Die historischen Prüfberichte wurden nicht nachträglich auf einen anderen Stand umgeschrieben.

`evidence/preparation-readme.md` enthält noch Formulierungen aus der Vorbereitung vor dem Austausch auf dem Webhost. Für den später bestätigten Veröffentlichungsstand ist `evidence/postpublish.json` maßgeblich.

Die Exporte wurden inhaltlich im Speicher geprüft. Eine vollständige Abnahme tatsächlicher Browserdownloads wird daraus nicht abgeleitet. Die deutsche Wortformerkennung bleibt begrenzt; beliebige Stammänderungen, flektierte Adjektive und sprachliche Mehrdeutigkeiten sind damit nicht allgemein gelöst.

## Lokale Prüfung und Ansicht

Prüfsummen prüfen, ausgehend von der Repository-Wurzel:

```sh
cd releases/demo-2026-11-26
shasum -a 256 -c SHA256SUMS
```

Für eine lokale Ansicht aus der Repository-Wurzel einen statischen Server starten:

```sh
python3 -m http.server 8001 --bind 127.0.0.1 --directory releases/demo-2026-11-26
```

Danach `http://127.0.0.1:8001/demo/?ui=de&source=de-DE&target=en-US` öffnen. Die Anwendung benötigt HTTP und den Pfad `/demo/`. Der eigentliche Demo-Bestand liegt vollständig lokal vor. Verweise auf Homepage, Kontakt und Datenschutz gehören zur öffentlichen Website und können in dieser isolierten Ansicht fehlen.

## Wiederherstellung und Rückfall

Für eine spätere ausdrücklich beauftragte Wiederherstellung ausschließlich den Inhalt von `demo/` für den Webpfad `/demo/` verwenden. Vor dem Austausch den dann aktuellen Webstand prüfen; diesen historischen Snapshot nicht über inzwischen weiterentwickelte Dateien kopieren. Nach dem Austausch sind ein erneuter Dateiabgleich und eine gezielte Funktionsprüfung erforderlich. `previous/`, `evidence/` und die Prüfmanifeste gehören nicht in den öffentlichen Demo-Pfad.

Der unmittelbar vorherige Laufzeitstand lässt sich in einer separaten Arbeitskopie herstellen: `demo/` vollständig kopieren, die sechs Dateien aus `previous/` an den gleichen relativen Pfaden ersetzen und die damals noch nicht vorhandene Datei `src/app/search-ranking.js` entfernen. Vorher-/Nachher-Prüfsummen stehen in `changed-files.json`; der Daten- und Bildbestand blieb bei der heutigen Veröffentlichung gleich.
