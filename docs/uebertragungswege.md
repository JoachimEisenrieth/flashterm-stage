# flashterm stage: Übertragungswege und Ablage

Stand: 27. November 2026, nach den praktischen Exportprüfungen in Inspector und Übersetzungshilfe. Alle Uhrzeiten in diesem Dokument sind MEZ.

Diese Markdown-Datei ist die maßgebliche Arbeitsdokumentation für die Übertragung von Quellcode, Projektkopien und Veröffentlichungen. Sie wird zusammen mit dem Projekt versioniert. Eine Änderung im Chat, eine Dateiübertragung und eine Veröffentlichung sind jeweils eigene Schritte mit einem eigenen Nachweis.

## Verbindlicher Arbeitsablauf für die Assistenz

Joachim gibt das fachliche Ziel vor. Die ausführende Assistenz übernimmt die Organisation, die technische Durchführung und die Pflege dieser Dokumentation. Dieses Dokument dient der Wiederaufnahme bestehender Abläufe; es ist keine Einrichtungs- oder Übertragungsliste für Joachim.

- Vor einer Übertragung zuerst `AGENTS.md`, diese Dokumentation und den vorhandenen Status lesen. Bereits bekannte Pfade, Repositorys und bestätigte Übertragungswege wiederverwenden.
- Eine vorübergehende Zugangssperre ist ein offener Zugang, kein Anlass, eine neue Ordnerstruktur, zusätzliche Entwicklungsumgebung oder einen neuen Standardweg einzuführen.
- Falls eine Anmeldung notwendig ist, Joachim genau diese Anmeldung im vorgesehenen Zugang vorlegen. Nach seiner Anmeldung den bereits beauftragten Ablauf eigenständig fortsetzen. Keine Kennwörter oder Anmeldecodes im Chat abfragen.
- Joachims Mitwirkung auf den tatsächlich nötigen Anmelde- oder Freigabeschritt begrenzen. Keine vorbereitenden Strukturaufgaben oder wiederholten inhaltlichen Bestätigungen verlangen, wenn Ziel und Auftrag bereits feststehen.
- Eine notwendige Abweichung vom bestehenden Weg sachlich begründen und mit Quelle, Ziel und Ergebnis dokumentieren. Neue dauerhafte Ablagen oder Zugriffsmodelle nicht aus einem fehlgeschlagenen Anmeldeversuch ableiten.
- Einen vorbereiteten Zwischenstand, eine Dateiübertragung und eine öffentliche Veröffentlichung immer getrennt ausweisen. Die Dokumentation im vorhandenen Projekt und die vorhandene geteilte Dokumentdatei fortschreiben.

GitHub-Anmeldung und Übertragung des Funktions- und Agenda-Stands sind bestätigt. Über den wieder funktionierenden Hetzner-WebFTP-Zugang wurden die fünf vorgesehenen Laufzeitdateien aktiviert; öffentliche Prüfsummen und Browserprüfung bestätigen Ergebnisübersicht und Agenda. Die vorübergehende Prüfkopie liegt außerhalb des öffentlichen Domainverzeichnisses. Am 27. November folgte die erfolgreiche begrenzte Prüfung tatsächlicher Exporte aus Inspector und Übersetzungshilfe mit deutscher und englischer Oberfläche. Die Übernahme in die bestehende Mac-Arbeitskopie bleibt offen. Die Nachweise werden auf demselben Branch fortgeschrieben; die jeweilige Commit-ID ist der Git-Historie zu entnehmen.

## 1. Vier Zustände klar unterscheiden

| Aussage | Was sie tatsächlich bestätigt | Was dafür als Nachweis dient |
| --- | --- | --- |
| **Committet** | Ein bestimmter Stand ist in der Git-Historie der jeweiligen Arbeitskopie festgehalten. | Commit-ID und sauberer Arbeitsbaum. |
| **Zu GitHub übertragen** | GitHub besitzt diesen Commit auf dem vereinbarten Branch. | Erfolgreicher Push und anschließender Vergleich der vollständigen Commit-ID mit dem entfernten Branch. |
| **Auf dem Mac vorhanden** | Die Projektdateien liegen im tatsächlichen Zielordner auf Joachims Mac. | Geprüfter Zielpfad, Commit-ID und vollständig lesbare Dateien auf diesem Rechner. |
| **Veröffentlicht** | Die vorgesehenen Dateien werden von der öffentlichen Demo ausgeliefert und der geänderte Ablauf wurde geprüft. | Öffentlicher Dateiabgleich und Funktionstest im Browser. |

Ein Commit überträgt keine Dateien zu GitHub. Ein Push veröffentlicht die Demo nicht automatisch. Ein bereitgestelltes Downloadpaket bestätigt noch keine Ablage auf dem Mac.

## 2. Orte und ihre Aufgaben

| Ort | Aufgabe | Bestätigter Stand beziehungsweise Grenze |
| --- | --- | --- |
| Aktuelle ChatGPT-Arbeitsumgebung | Code bearbeiten, prüfen, committen und Übergaben vorbereiten. | Temporäre Linux-Umgebung unter `/workspace`; kein Ordner auf dem Mac. |
| GitHub: [JoachimEisenrieth/flashterm-stage](https://github.com/JoachimEisenrieth/flashterm-stage) | Gemeinsame, vom einzelnen Rechner unabhängige Git-Historie. | Branch `codex/result-summary-20261126` erfolgreich übertragen; nachfolgende Dokumentationsstände werden auf demselben Branch fortgeschrieben und nach jedem Push abgeglichen. |
| Mac-Projektordner | Dauerhaft verfügbare lokale Arbeitskopie zum Lesen und Weiterentwickeln. | Der Finder-Screenshot vom 26.11.2026 bestätigt `/Users/joachimeisenrieth/Development` als Basisordner; geöffnet ist darin `flashterm Homepage`. Die bestehende Stage-Ablage wird vor einer Übernahme geprüft und weiterverwendet. Historisch belegt ist `/Users/joachimeisenrieth/Development/flashterm STAGE`. |
| Aktives `demo/` im Repository | Bearbeitbare Fassung der öffentlichen Demo. | Enthält die neue Ergebnisübersicht und die ergänzte Entwicklungsagenda. |
| `releases/demo-2026-11-26/` | Unveränderlicher Nachweis des vorherigen öffentlichen Releases und Rückweg. | Historischer Snapshot bleibt unverändert. |
| `/workspace/shared/` | Dateiaustausch zwischen dieser Arbeitsumgebung und dem bereitgestellten Browser. | Technischer Zwischenort für Uploads; keine Ablage auf dem Mac und kein Veröffentlichungsnachweis. |
| Hetzner-Webhosting | Auslieferung der öffentlichen Website und Demo. | Anmeldung und Dateiübertragung über konsoleH/WebFTP erfolgreich; fünf Dateien aktiviert, vier Vorgänger als Rückfallkopien erhalten. |
| [Öffentliche Demo](https://www.flashterm.eu/demo/?ui=de&source=de-DE&target=en-US) | Für Besucher sichtbarer Funktionsstand. | Ergebnisübersicht und Agenda veröffentlicht. Alle fünf Datei-Hashes am 26.11.2026 um 22:15:28 Uhr bestätigt; Deutsch und Englisch in beiden Modi ergänzend im Live-Browser geprüft. |

Die Server-Anwendung in der Repository-Wurzel und die aktive öffentliche Demo unter `demo/` sind unterschiedliche Fassungen. Für die öffentliche Demo werden gezielt Dateien aus `demo/` verwendet. Die Wurzeldateien werden nicht pauschal darüberkopiert.

## 3. Übersicht der Übertragungswege

| Von → nach | Übertragungsweg | Zweck und aktueller Zustand |
| --- | --- | --- |
| Bearbeitete Dateien → lokale Git-Historie | Commit | Änderungen nachvollziehbar festhalten. Funktion und Agenda sind committet. |
| Arbeitskopie → GitHub | `git push` | Anmeldung als `JoachimEisenrieth`, Push und anschließender Commit-Vergleich erfolgreich; Upstream für den Branch eingerichtet. Funktion, Agenda und nachfolgende Dokumentation liegen auf demselben Branch. |
| GitHub → zusätzliche Arbeitskopie | `git clone` | Nur bei tatsächlich benötigter zusätzlicher Kopie; kein Standardersatz für einen vorhandenen Projektordner. Für den neuen Stand setzt dies einen bestätigten Push voraus. |
| GitHub → vorhandene Mac-Arbeitskopie | Fetch und bewusste Übernahme | Neue Commits holen und lokale Arbeit berücksichtigen. Der vorhandene Mac-Ordner muss vorher geprüft werden. |
| Diese Arbeitsumgebung → Mac | Vorbereitete Git-Projektkopie als ZIP | Transportreserve des Stands `f76a07b`, bereits erstellt. Keine neue führende Ablage und kein Auftrag an Joachim, eine zusätzliche Projektstruktur einzurichten. Die tatsächliche Übernahme auf dem Mac bleibt offen. |
| Geprüftes Demo-Paket → Hetzner | WebFTP in konsoleH | Erfolgreich: fünf Laufzeitdateien aktiviert und öffentlich nachgeprüft. Die vier ersetzten Vorgänger bleiben unter `*.pre-result-summary-20261126.*` erhalten. |
| Hetzner → Browser beziehungsweise Prüfwerkzeug | Öffentliche HTTPS-Abrufe | Ausgelieferte Dateien und sichtbares Verhalten nachprüfen. Dieser Leseweg veröffentlicht selbst nichts. |
| Inspector / Übersetzungshilfe → Exportprüfdateien | Excel-, CSV- und JSON-Schaltflächen im Browser | Am 27.11.2026 insgesamt 15 tatsächliche Downloads in fünf Fällen geprüft; beide Arbeitsmodi und Oberflächensprachen sind für die beschriebenen Beispiele vertreten. Den vom Browser gemeldeten vollständigen Downloadpfad verwenden; Belegkopien werden bytegleich mit Prüfsummen im vorhandenen `docs/verification/` gesichert. |
| Gesicherter vorheriger Release → Hetzner | Gezielte Rückübertragung | Bei einem Fehler den vorherigen Funktionsstand wiederherstellen. Vier Vorgängerdateien für die aktuelle Änderung sind gesichert. |
| BACKSTAGE/FileMaker → Stage-Datenbestand | Geprüfte Publication mit Assets | Eigener fachlicher Veröffentlichungsprozess. Gehört nicht zum aktuellen Code- und Agenda-Update. |
| Ein Rechner → anderer Rechner über `/Volumes/TRANSFER` | Transportkopie | Historisch vorgesehener Austauschweg. Hier nicht verfügbar; die Partition ist laut Projektregel kein dauerhaftes Backup. |

Für diesen Ablauf ist keine automatische Veröffentlichung von GitHub nach Hetzner nachgewiesen. Der bestehende Veröffentlichungsweg bleibt konsoleH/WebFTP. Ein fehlgeschlagener Zugang führt nicht automatisch zu einer neuen Übertragungstechnik.

## 4. Aktueller Entwicklungs- und Zugangsstand

### Code und Prüfungen

| Commit | Bedeutung |
| --- | --- |
| `96fe202` | Vorherigen Evaluierungs- und Veröffentlichungsstand dokumentiert und gesichert. |
| `3d828cf` | Sichtbare Ergebnisübersicht mit Einträgen und eindeutigen Fundstellen umgesetzt. |
| `7f02379` | Öffentliche Entwicklungsagenda auf Deutsch und Englisch ergänzt. |
| `4178e3f` | Bestehende Übertragungswege und Anmeldung durch den Benutzer dokumentiert; dieser Stand ist auf GitHub bestätigt. |
| `8cf457a` | Veröffentlichung, Browserprüfung und Rückweg dokumentiert; bei der Wiederaufnahme am 27. November erneut auf GitHub bestätigt. |
| `31beacb` | Roadmap nach der bestätigten Wiederaufnahme fortgeschrieben und zu GitHub übertragen. |
| `7547abb` | Erste sechs tatsächliche Inspector-Downloads, Prüfbericht und Übertragungsdokumentation gesichert; GitHub-Stand bestätigt. |

Der Funktions- und Agenda-Stand ist `7f0237944bd086bb99bafed193e8e3d883cdc06c` auf dem Branch `codex/result-summary-20261126`. Die ergänzende Übertragungsdokumentation kann in einem späteren Commit desselben Branchs liegen; die genaue Paketversion ist deshalb immer mit `git log -1` beziehungsweise dem Paket-Prüfprotokoll festzustellen.

Für die Funktionsänderung sind 260 von 260 automatisierten Tests bestanden, darunter zwölf neue gezielte Prüfungen. Die anschließende Agenda-Ergänzung wurde auf JavaScript-Syntax und die erzeugten deutschen und englischen Inhalte geprüft. Dieser historische Testlauf verwendete einen ersetzten DOM und Sanitizer. Ergänzend sind nun die tatsächliche Browserdarstellung, DOMPurify und die erzeugten ARIA-Attribute geprüft. Die Desktop-Prüfung bei 1348 CSS-Pixeln bestand auf der passenden Prüfkopie und abschließend auf der öffentlichen Demo. Eine schmale Ansicht konnte mit der verfügbaren Browser-API nicht eingestellt werden; ein echter Screenreader wurde nicht getestet. Diese Grenzen bleiben im [Browser-Prüfnachweis](verification/result-summary-browser-2026-11-26.json) ausdrücklich erhalten.

Am 27. November wurden zunächst die tatsächlichen Excel-, CSV- und JSON-Downloads für zwei deutsche Inspector-Beispiele geprüft. Um 00:35 Uhr folgten der englische Inspector sowie die Übersetzungshilfe mit deutscher und englischer Oberfläche, jeweils mit vier Einträgen und fünf Fundstellen. Alle 15 Dateien enthalten die erwarteten Einträge, Bewertungen, Vorzugsbenennungen und Fundstellenzahlen. Die Excel-Originale wurden unverändert importiert und gerendert; Microsoft Excel selbst wurde nicht bedient.

CSV und JSON der Übersetzungshilfe sind in beiden Oberflächensprachen jeweils bytegleich. Ihre technische Struktur und die Reihenfolge der Exportzeilen unterscheiden sich vom Inspector beziehungsweise von der sichtbaren Ergebnistabelle; der Abgleich erfolgt deshalb anhand der Benennung und der zugehörigen Werte. Die erhaltenen Belegdateien, die ältere Excel-Beschriftung und die genaue Abdeckung stehen im [erweiterten Exportprüfbericht](inspector-export-2026-11-27.md). Weitere Sprachpaare und die Gegenrichtung sind damit nicht abgenommen.

### Zugänge und noch ausstehende Übernahmen

- **GitHub:** Anmeldung als `JoachimEisenrieth` mit `gh api user` bestätigt. `git push --set-upstream origin codex/result-summary-20261126` war erfolgreich; der anschließende `git ls-remote`-Abgleich bestätigte exakt `4178e3f283db2e533acc6524fe0e378f1156301d` auf `refs/heads/codex/result-summary-20261126`. Der Upstream ist eingerichtet. Diese Bestätigung wurde am 26.11.2026 um 21:43:26 Uhr dokumentiert; die früheren Anmeldeprobleme sind damit erledigt. Spätere Commits werden gesondert übertragen und nachgeprüft.
- **Hetzner:** Anmeldung und Dateioperationen in der aus konsoleH geöffneten WebFTP-Dateiverwaltung waren erfolgreich. Die frühere fehlgeschlagene Anmeldung ist erledigt. Domainzuordnung und Demo-Ziel wurden erneut im UI geprüft; die fünf vorgesehenen Dateien sind aktiviert.
- **Mac:** Der Basisordner `/Users/joachimeisenrieth/Development` ist durch den vom Nutzer bereitgestellten Finder-Screenshot bestätigt. In dieser Sitzung besteht weiterhin kein direkter Zugriff auf das Dateisystem des Mac; dort wurde noch keine neue Stage-Kopie abgelegt.
- **Öffentliche Demo:** Ergebnisübersicht und Agenda sind veröffentlicht. Der unabhängige HTTPS-Abgleich bestätigte am 26.11.2026 um 22:15:28 Uhr alle fünf vorgesehenen Dateien bytegenau. Die abschließende Live-Prüfung bestätigte Deutsch und Englisch, Inspector und Übersetzungshilfe mit jeweils 2 Einträgen und 6 Fundstellen sowie beide Agenda-Fassungen. Die frühere Vorabprüfung um 19:30:30 Uhr bleibt als Nachweis des Vorgängerstands erhalten.
- **Prüfkopie:** Der vorübergehend öffentliche Ordner wurde ohne Löschen nach `/private/demo-pruefung-20261126` verschoben. Das Ziel war in WebFTP sichtbar und der Ordner im öffentlichen Domainverzeichnis nicht mehr vorhanden. Ein unabhängiger Abruf der bisherigen Prüf-URL bestätigte um 22:17:37 Uhr HTTP 404 ohne Demo-Marker.

Der Auftrag zum Speichern und Veröffentlichen liegt bereits vor. Fehlende technische Zugänge sind von einer fehlenden inhaltlichen Freigabe zu unterscheiden.

## 5. Bestehende Mac-Ablage und vorbereitete Transportkopie

Der bestätigte Basisordner ist `/Users/joachimeisenrieth/Development`. Im Finder-Screenshot ist darin `flashterm Homepage` geöffnet. Als vorhandener Stage-Projektpfad ist `/Users/joachimeisenrieth/Development/flashterm STAGE` historisch dokumentiert; seine heutige Identität und sein Git-Stand müssen beim tatsächlichen Zugriff geprüft werden. Das Homepage-Projekt ist kein Ziel für die Stage-Dateien.

Der Wunsch nach einer Version im Code-Ordner bleibt bestehen. Die Assistenz prüft zuerst die vorhandene Stage-Arbeitskopie und übernimmt den beauftragten Stand dort nachvollziehbar. Ohne Dateizugriff wird die Übernahme als offen dokumentiert. Daraus entsteht keine neue Einrichtungsaufgabe für Joachim.

Die bereits vorbereitete ZIP `flashterm-stage-Codekopie-2026-11-26-f76a07b.zip` enthält eine unabhängig geprüfte Git-Arbeitskopie mit Quellen und erreichbarer Branch-Historie. Sie bleibt eine Transportreserve dieses datierten Stands. Ihr enthaltener Ordnername ist eine Paketkennzeichnung und legt keinen neuen dauerhaften Projektordner fest. Die hier fortgeschriebene Dokumentation ersetzt die ältere Dokumentfassung innerhalb dieser unveränderten ZIP.

Die Transportkopie enthält keine lokale `config.js`, keine ursprüngliche Git-Zugangskonfiguration und keine ignorierten Arbeitsdateien. Ihr `origin` verweist auf die bekannte GitHub-Adresse; dies bestätigt weder eine Anmeldung noch eine Synchronisation.

Beim Zugriff auf die vorhandene Mac-Arbeitskopie prüft die Assistenz Pfad, Repository, Branch, letzten Commit und uncommittete Änderungen. Anschließend werden die beauftragten Commits gezielt übernommen. Neue Commits holen, lokale Änderungen berücksichtigen und das Ergebnis prüfen gehören zur technischen Durchführung durch die Assistenz. Ein neuer Clone ist nur bei einem konkret festgestellten Bedarf an einer zusätzlichen Arbeitskopie vorgesehen.

### GitHub-Übertragung prüfen und fortschreiben

Die Übertragung bis einschließlich `4178e3f283db2e533acc6524fe0e378f1156301d` ist bestätigt. Für spätere Commits wird derselbe Ablauf nach Prüfung des beabsichtigten Branchs fortgeführt:

```sh
git push -u origin codex/result-summary-20261126
git ls-remote --heads origin refs/heads/codex/result-summary-20261126
```

Die entfernte Commit-ID muss mit dem vorgesehenen lokalen Stand übereinstimmen. Erst dann lautet der Status „zu GitHub übertragen“. Falls der entfernte Branch zwischenzeitlich andere Änderungen enthält, werden diese vor einer weiteren Übernahme verglichen; ein Force-Push ist nicht Teil dieses Ablaufs.

## 6. Veröffentlichung auf Hetzner

### Bestätigtes Ziel

Die am 26.11.2026 geprüfte Hosting-Verwaltung zeigte für `flashterm.eu` das Startverzeichnis `/flashterm-eu-test-20261109`. Im Verzeichnisbaum lag dieser Ordner unter `public_html` und enthielt `demo`.

Das zu prüfende Ziel in der Dateiverwaltung ist somit:

```text
public_html/flashterm-eu-test-20261109/demo/
```

Der entsprechende öffentliche Pfad ist `https://www.flashterm.eu/demo/`. Der Namensbestandteil „test“ im Ordnernamen macht dieses Ziel nicht zu einer unveröffentlichten Testumgebung: Die Domain war genau darauf eingestellt.

Der verwendete Bedienweg lautet: konsoleH → Webhosting `d7c4.your-vhost.de` → Einstellungen → WebFTP. Vor einem späteren Austausch werden Domainzuordnung und Zielordner erneut geprüft. Ältere Centron-, IONOS-, Windows- oder Ubuntu-Betriebsanleitungen sind kein Ersatz für diese Zielprüfung der heutigen Demo.

### Fünf Dateien in der richtigen Reihenfolge

Die Pfade in dieser Tabelle sind relativ zum bestehenden öffentlichen Demo-Verzeichnis. Quelle ist jeweils die aktive Arbeitskopie unter `demo/`.

| Reihenfolge | Datei | Zweck |
| ---: | --- | --- |
| 1 | `src/app/mining-result-summary.js` | Neues Hilfsmodul für Zählung und Texte. |
| 2 | `json/translations.json` | Deutsche und englische Beschriftungen. |
| 3 | `flashterm.css` | Sichtbare Gestaltung der Übersicht. |
| 4 | `flashterm.js` | Controller, der das zuvor bereitgestellte Modul importiert. |
| 5 | `demo.js` | Öffentliche Entwicklungsagenda auf den neuen Funktionsstand bringen. |

Der neue Controller darf nicht vor seinem importierten Modul bereitgestellt werden. Die Agenda folgt nach der zugehörigen Funktion.

Das vollständige Projekt, Git-Historie, ZIP-Archive, Prüfprotokolle und lokale Konfigurationsdateien werden nicht in das öffentliche Demo-Verzeichnis geladen. Das vorbereitete kleine Veröffentlichungsarchiv enthält ausschließlich diese fünf Laufzeitdateien. Sein Rückwegarchiv enthält die vier vorherigen Dateien.

### Beobachtetes WebFTP-Verhalten und Rückfallkopien

WebFTP überschreibt beim Upload eine gleichnamige vorhandene Datei nicht, sondern legt eine Datei mit einem Namenszusatz wie `(1)` an. Ein erfolgreicher Upload allein aktiviert deshalb noch nicht die neue Fassung. Der ausgeführte Ablauf lautet: neue Datei hochladen und zuordnen, bisherigen kanonischen Dateinamen unter `*.pre-result-summary-20261126.*` sichern, anschließend die neue Datei auf den kanonischen Namen umbenennen und öffentlich per Hash prüfen. Bereits erhaltene Rückfallkopien werden nicht überschrieben. Für die vier ersetzten Dateien wurden diese Vorgänger erhalten; das neue Hilfsmodul hatte keinen Vorgänger.

Wird dieselbe lokale Datei unmittelbar erneut ausgewählt, kann die Dateiauswahl ohne neues Upload-Ereignis bleiben. In diesem Fall WebFTP neu laden, gegebenenfalls den Willkommensdialog schließen und den üblichen Upload erneut ausführen; anschließend die tatsächlich entstandene Datei prüfen.

### Browserprüfung und vorübergehende Prüfkopie

Die interne Vorschau blieb mit HTTP 401 blockiert; ein `file://`-Aufruf wurde durch die Browser-URL-Regeln abgewiesen. Über den bestehenden konsoleH/WebFTP-Weg wurde deshalb vorübergehend eine Kopie unter `public_html/flashterm-eu-test-20261109/demo-pruefung-20261126/demo/` bereitgestellt und mit den fünf vorgesehenen Dateien bestückt. Ihr geprüfter Laufzeitstand entsprach bytegenau der vorgesehenen Veröffentlichung.

Auf dieser Kopie wurden Deutsch und Englisch in Inspector und Übersetzungshilfe mit 2 Einträgen und 6 Fundstellen sowie ohne Treffer mit 0/0 geprüft. Zusätzlich bestanden die deutsche Einzahl 1/1, das Leeren des Textes, das Pilzzucht-Beispiel mit 14/16 und die Prüfung beider Agenda-Fassungen. Im tatsächlichen DOM nach DOMPurify blieben der Live-Bereich mit `role="status"` und `aria-live="polite"` sowie die sichtbare Kopie mit `aria-hidden="true"` erhalten. Die breite Ansicht bei 1348 CSS-Pixeln war ordentlich dargestellt. Eine schmale Ansicht wurde nicht geprüft, weil die verfügbare Browser-API sie nicht einstellen konnte; die statische CSS-Prüfung zeigte keinen konkreten Blocker. Ein echter Screenreader-Test ist weiterhin nicht erfolgt.

Nach dem Live-Austausch wurden Deutsch und Englisch sowie beide Modi erneut direkt unter `/demo/` geprüft: jeweils 2 Einträge und 6 Fundstellen, passende englische Zielbenennungen sowie vollständige neue und vorhandene Agenda-Einträge. Auch die Live-Ansicht bei 1348 CSS-Pixeln war korrekt dargestellt. Diese Desktop-Abnahme ist abgeschlossen; sie behauptet keine Prüfung aller Ansichtsgrößen oder assistiver Technik.

Die Prüfkopie wurde anschließend vollständig nach `/private/demo-pruefung-20261126` verschoben. In WebFTP war sie im privaten Bereich sichtbar und im öffentlichen Domainverzeichnis nicht mehr vorhanden; es wurden keine Dateien gelöscht. Der öffentliche GET der bisherigen Prüf-URL lieferte am 26.11.2026 um 22:17:37 Uhr HTTP 404 ohne Demo-Marker.

### Öffentlicher Dateiabgleich

Der unmittelbar vor der Übernahme erneuerte Vorabgleich um 22:06:45 Uhr bestätigte weiterhin die vier gesicherten Vorgänger und das noch fehlende neue Hilfsmodul. Dieser Abgleich und die bytegenaue Prüfung der Browser-Prüfkopie um 22:00:13 Uhr sind im nachfolgenden Veröffentlichungsnachweis vollständig mitgeführt.

Der unabhängige HTTPS-Abgleich am 26.11.2026 um 22:15:28 Uhr bestätigte alle fünf kanonischen Laufzeitdateien mit HTTP 200, erwarteter Länge und SHA-256 des Funktions- und Agenda-Stands `7f02379`. Alle 74 Prüfsummeneinträge des historischen Release-Archivs bestanden weiterhin. [Dateiabgleich und Entfernung der öffentlichen Prüfkopie](verification/result-summary-postpublish-2026-11-26.json) sowie [Browserprüfung](verification/result-summary-browser-2026-11-26.json) belegen gemeinsam die abgeschlossene Veröffentlichung.

Bei einer späteren Veröffentlichung werden der dann vorhandene öffentliche Stand und das neue Paket erneut verglichen. Ein früherer Abgleich ersetzt diese Prüfung nicht.

### Rückweg

Falls die veröffentlichte Ergänzung einen Fehler zeigt, werden die vier Vorgängerdateien in dieser Reihenfolge wiederhergestellt:

1. bisherige `demo.js`;
2. bisherige `flashterm.js`;
3. bisherige `json/translations.json`;
4. bisherige `flashterm.css`.

Für das neue Hilfsmodul gibt es keinen Vorgänger. Nach Wiederherstellung des alten Controllers wird es nicht mehr importiert und kann zunächst unbenutzt liegenbleiben. Historische Release-Snapshots und bereits vorhandene Rückfallkopien werden erhalten. Für die Rückübertragung können die geprüften Dateien des Rückwegarchivs verwendet werden; wegen der WebFTP-Namenskollisionen werden sie ebenso bewusst auf die kanonischen Namen aktiviert. Der dann aktuelle Stand und die erhaltenen Vorgänger bleiben gesichert. Anschließend folgen erneut öffentlicher Hashvergleich und Browserprüfung.

## 7. Terminologiedaten getrennt übertragen

Der jetzige Transfer ändert Anwendungscode und Oberflächentexte. Der öffentliche Fungi-Datenstand bleibt bei 61 Begriffen, 343 Termeinträgen, sieben Inhaltssprachen und 24 Bildern; sein Datenstand ist der 20. November 2026.

Eine Datenveröffentlichung hat eine eigene Abfolge: fachlich freigegebene Daten aus BACKSTAGE/FileMaker exportieren, Publication und Bilder prüfen, anschließend den gewünschten Stand in Stage aktivieren. Ein Datenimport ist noch keine öffentliche Veröffentlichung. Ebenso führt ein Code-Push nicht automatisch zu neuen Terminologiedaten.

Die heutige statische Hetzner-Demo verwendet den mitgeführten öffentlichen Snapshot. Die frühere automatische Veröffentlichung einer anderen Serverinstallation belegt keine entsprechende Live-Anbindung dieser Demo.

Siehe [Datenveröffentlichung aus BACKSTAGE](backstage-publication.md), [Publication-Architektur](stage-publication-architecture.md) und die Projektregeln in [AGENTS.md](../AGENTS.md).

## 8. Nachweise und Pflege

Für jede abgeschlossene Übergabe werden Quelle, Ziel, vollständige Commit-ID beziehungsweise Datenversion, Zeitpunkt, Prüfergebnis und Rückweg festgehalten. Offene oder fehlgeschlagene Übertragungen bleiben ausdrücklich als solche markiert.

Nach einer bestätigten Ablage auf dem Mac werden der tatsächlich verwendete Projektpfad und die dort geprüfte Commit-ID ergänzt. Nach einem bestätigten Push wird die entfernte Commit-ID ergänzt. Nach erfolgreicher Veröffentlichung werden Webstand und Agenda gemeinsam als erledigt dokumentiert.

Die folgenden Belege liegen mit im versionierten Projekt:

- [Aktueller Übertragungsstatus und fünf Dateiprüfsummen](verification/transfer-status-2026-11-26.json).
- [Öffentlicher Vorabgleich des Vorgängerstands](verification/result-summary-prepublish-2026-11-26.json).
- [Erfolgreicher Live-Dateiabgleich, historisches Archiv und Entfernung der öffentlichen Prüfkopie](verification/result-summary-postpublish-2026-11-26.json).
- [Browserprüfung mit ausdrücklich benannten Grenzen](verification/result-summary-browser-2026-11-26.json).
- [Praktische Exportprüfung in Inspector und Übersetzungshilfe vom 27. November](inspector-export-2026-11-27.md), [erster Nachweis mit sechs unveränderten Belegdateien](verification/inspector-export-2026-11-27.json) und [Erweiterung mit neun weiteren Belegdateien](verification/export-i18n-2026-11-27.json).
- [Prüfnachweis der Ergebnisübersicht](verification/result-summary-2026-11-26.json).
- [Beschreibung der Ergebnisübersicht und Agenda](result-summary-2026-11-26.md).
- [Entwicklung der aktiven Demo](demo-development.md).
- [Historischer Release und Rückweg](../releases/demo-2026-11-26/README.md), einschließlich [erfolgreicher damaliger Veröffentlichungsprüfung](../releases/demo-2026-11-26/evidence/postpublish.json).

Der aktuelle Mac-Basisordner ist durch den vom Nutzer am 26.11.2026 bereitgestellten Finder-Screenshot belegt. Historisch bekannte weitere Mac-Pfade und die beobachteten Zugangsfehler sind als solche gekennzeichnet. Zugangsdaten und abgelaufene Anmeldecodes werden nicht in diese Dokumentation übernommen.
