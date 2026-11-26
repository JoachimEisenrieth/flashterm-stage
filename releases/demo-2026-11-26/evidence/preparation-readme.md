# flashterm Stage – geprüfte Demo-Fassung vom 26. November 2026

## Status

Diese Fassung arbeitet die fachliche Evaluierung sowie die gewünschte transparente Einladung zum Mitgestalten ein. Sie wurde zunächst als separate Arbeitsfassung erstellt; die öffentliche Demo unter https://www.flashterm.eu/demo/?ui=de wurde bei dieser ursprünglichen Erstellung nicht ersetzt. Das Paket dokumentiert die geprüfte Fassung einschließlich der unten beschriebenen Übergangsabsicherung. Der tatsächliche Veröffentlichungsstand wird getrennt bestätigt. Es gab keinen Commit oder Push in das Stage-Repository und keine Änderung an Kundeninstanzen.

## Enthaltene Änderungen

- **Übersetzungshilfe / Translation aid:** neuer sichtbarer Name, verständliche Beschreibung und passende Modusbezeichnung im Excel-Bericht. Interne Kennung `translator` und vorhandene Datenformate bleiben erhalten.
- **Wiki-Suche:** exakte Treffer, Treffer am Anfang einer Benennung und anschließend Enthalten-Treffer. Passende Benennungen desselben Begriffs bleiben beieinander; die beste Übereinstimmung bestimmt den Rang dieser Gruppe. Nicht passende Synonyme werden nicht hinzugefügt.
- **Deutsche Wortformen:** begrenzte additive Regeln für ausgewählte Substantivfamilien. Beispielsweise werden Kräuterseitlinge, Kräuterseitlings und Königsausternpilzes ihren hinterlegten Benennungen zugeordnet. Explizit hinterlegte Formen haben Vorrang. Konkurrierende Ableitungen verschiedener Grundformen werden nicht geraten. Textausschnitte zeigen die ursprüngliche Form und ihre tatsächliche Position.
- **Navigation:** verspätete und überholte Begriffsabrufe verdrängen keine neuere Ansicht. Ein erfolgreicher Detailklick aktiviert Wiki und blendet die Texteingabe aus. Zielbenennungen öffnen Details in der passenden Zielsprache. Eingabetext und ausgewähltes Sprachpaar bleiben beim Wechsel erhalten.
- **Mitgestaltung:** ein freiwilliger Hinweis verlinkt den bestehenden Kontaktweg. Ein aufklappbarer Entwicklungsstand unterscheidet Ergänzungen, Verbesserungen, bereits geprüftes Verhalten und offene Grenzen. Keine Namen oder Originalaussagen der evaluierenden Personen werden veröffentlicht.
- **Schmale Ansichten:** die vier Arbeitsmodi stehen auf kleinen Bildschirmen in zwei Reihen, damit „Übersetzungshilfe“ lesbar bleibt.

## Was bewusst erhalten bleibt

Der aktuelle Inspector prüft beide ausgewählten Inhaltssprachen. Die Übersetzungshilfe analysiert die Ausgangssprache und zeigt bevorzugte Benennungen der Zielsprache. Die vorhandene Zusammenführung gleicher Benennungen über mehrere Sprachen bleibt erhalten. Publication, Begriffsdefinitionen, Status, Bilder, Quellenangaben und weitere aktuelle Demo-Funktionen werden nicht durch die ältere Git-Basis ersetzt.

Die Übersetzungshilfe übersetzt keine vollständigen Texte. Die Wortformerkennung ist keine vollständige Grammatikprüfung: insbesondere beliebige Stammänderungen, veränderte Adjektive und sprachliche Mehrdeutigkeiten bleiben offen. Andere Sprachen bekommen keine deutschen Ableitungsregeln.

## Nachweise

| Prüfung | Ergebnis |
| --- | --- |
| Unveränderte zugängliche Git-Basis | 223 von 223 Tests bestanden |
| Integrierte Git-Basis | 248 von 248 Tests bestanden |
| Navigation der aktuellen Demo-Fassung | 6 von 6 Regressionen bestanden |
| Integration mit dem tatsächlich veröffentlichten Datensatz | 17 von 17 Prüfungen bestanden |
| Ergänzende Übergangsprüfung der Hinweisinitialisierung | 4 von 4 VM-Proben bestanden: bisheriges/neues HTML jeweils auf Deutsch und Englisch; JavaScript-Syntaxprüfung bestanden |
| Evaluationstext 1 | 6 Fundstellen: 4 bevorzugt, 2 alternativ; vorher 3 |
| Evaluationstext 2 | 3 Fundstellen: 2 bevorzugt, 1 alternativ; vorher 0 |
| Französisch in Kleinschreibung | Bereits in der öffentlichen Referenz erkannt; in der Prüffassung ebenfalls korrekt |
| JSON, CSV und Excel | Geprüfte Exportinhalte stimmen hinsichtlich Benennungen, Status, Zieltermen und Fundstellenzahlen überein |
| Browser | Deutsche Wortformen, Originalkontexte, Moduswechsel, zielsprachlicher Detailklick, Rückmeldungsbereich, Desktop sowie 320/375-Pixel-Ansichten auf Deutsch und Englisch geprüft |

Die beiden Evaluationstexte enthalten jeweils zwei hinterlegte Benennungen desselben Begriffs. Fundstellenzahlen sind daher nicht mit der Anzahl unterschiedlicher Benennungen oder Begriffe gleichzusetzen. Bestehende Exporte liefern Fundstellenzahlen; einzelne Textkoordinaten und vollständige Kontextausschnitte sind nicht Teil dieser Exportformate. Die automatisierte Exportprüfung kontrolliert erzeugte Inhalte im Speicher; echte Browserdownloads wurden nicht zusätzlich abgenommen. Der normale damalige Wechselstillstand wurde in der aktuellen öffentlichen Demo nicht reproduziert. Die separat nachgewiesenen Navigationsfehler sind beschrieben, ohne sie als gesicherte Ursache der damaligen Beobachtung auszugeben.

### Ergänzung zur gestaffelten Bereitstellung

Die neue Hinweisinitialisierung in `demo.js` wird nur ausgeführt, wenn `#demo-development-changes` im geladenen HTML vorhanden ist. So bricht ein vorübergehender Mischstand aus bisherigem HTML und neuer JavaScript-Datei die weitere Initialisierung nicht ab. Die Absicherung umfasst auch die Auswahl der deutschen beziehungsweise englischen Hinweistexte. Vier gezielte VM-Proben mit den tatsächlichen IDs des bisherigen und neuen HTML sowie `node --check` wurden erfolgreich abgeschlossen. Die früheren 17 Integrationsprüfungen bleiben als ursprünglicher Teststand dokumentiert; nach dieser eng begrenzten Ergänzung wurde keine erneute breite Testabnahme behauptet.

SHA-256 der ergänzten `demo/demo.js`: `6c96ada400635c049a29c97fa58b634da682c29ac2b8a303fc38f8a91b2bc58b`.

## Paketinhalt

- `demo/`: vollständige geprüfte statische Fassung mit aktuellen veröffentlichten Daten und Bildern.
- `reference-demo/`: unveränderte öffentliche Referenz mit Prüfmanifesten.
- `changed-files.json`: die sechs geänderten Dateien und eine neue Datei mit Vorher-/Nachher-Prüfsummen.
- `demo-changes.patch`: lesbarer Quelldiff gegen die Referenz.
- `verification/`: ausführbare Navigationstests, Integrationsprüfung und detaillierte Ergebnisse.

Der Fungi-Datenstand stammt vom 20. November 2026: 61 Begriffe, 343 Termeinträge, sieben Inhaltssprachen. Die Datenquelle ist ein öffentlicher statischer Snapshot; es werden weder FileMaker-Zugangsdaten noch Kundenbestände mitgeliefert.

## Lokale Sichtprüfung

Aus diesem entpackten Paket kann ein gewöhnlicher statischer Webserver gestartet werden, zum Beispiel mit Python 3:

```bash
python3 -m http.server 8000 --directory .
```

Danach `http://localhost:8000/demo/?ui=de` oder `http://localhost:8000/demo/?ui=en` öffnen. Die Anwendung benötigt HTTP; ein direktes Öffnen von `index.html` als lokale Datei ist für ES-Module nicht geeignet. Der Pfad `/demo/` ist erforderlich, weil die Snapshot-Konfiguration ihre Daten und Bilder unter `/demo/releases/…` lädt. Der vorhandene Feedbacklink führt zur öffentlichen Kontaktseite. Weitere bestehende relative Homepage-/Präsentations-/Datenschutzlinks erwarten die normale Website unter derselben Domain und können beim lokalen Einzeltest fehlen.

## Automatisierte Prüfungen wiederholen

Mit Node.js 24, ohne Paketinstallation:

```bash
node --test verification/navigation-live.test.mjs
node verification/verify-demo-integration.mjs --candidate ./demo --reference ./reference-demo --repo .
```

Die Integrationsprüfung schreibt nur ihren Bericht und die Ergebnisdatei im Ordner `verification`. Sie verwendet die mitgelieferte XLSX-Bibliothek und führt keine Netzwerkanfragen aus. Die Testsuite der gesamten Stage-Anwendung liegt im gesonderten Git-Checkout; dieser Demo-Ordner ist kein Ersatz für die Serveranwendung.

## Spätere Bereitstellung und Rückfallweg

Vor einer Bereitstellung muss der dann aktuelle Inhalt von `/demo/` mit `changed-files.json` beziehungsweise der Referenz abgeglichen werden. Zwischenzeitliche Änderungen dürfen nicht blind überschrieben werden. Das Ziel bleibt der bestehende öffentliche Demo-Pfad; eine Servermigration ist hierfür nicht erforderlich. Nur der Inhalt von `demo/` gehört in diesen öffentlichen Pfad, nicht die Referenz oder Prüfunterlagen.

Die bisherige Demo bleibt bis zur Bereitstellung verfügbar. Für einen Rückfall werden die sechs veränderten Dateien aus der gesicherten Referenz wiederhergestellt; die neue unbenutzte Datei `src/app/search-ranking.js` beeinflusst die alte Fassung nicht. Eine vollständige Referenz steht zusätzlich im Paket. Die Prüfunterlagen allein bestätigen keinen abgeschlossenen Austausch auf dem vorhandenen Webhost; dazu gehört eine getrennte Prüfung des veröffentlichten Stands.
