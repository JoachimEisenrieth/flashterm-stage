# flashterm stage: Übertragungswege und Ablage

Stand: 26. November 2026. Alle Uhrzeiten in diesem Dokument sind MEZ.

Diese Markdown-Datei ist die maßgebliche Arbeitsdokumentation für die Übertragung von Quellcode, Projektkopien und Veröffentlichungen. Sie wird zusammen mit dem Projekt versioniert. Eine Änderung im Chat, eine Dateiübertragung und eine Veröffentlichung sind jeweils eigene Schritte mit einem eigenen Nachweis.

## Verbindlicher Arbeitsablauf für die Assistenz

Joachim gibt das fachliche Ziel vor. Die ausführende Assistenz übernimmt die Organisation, die technische Durchführung und die Pflege dieser Dokumentation. Dieses Dokument dient der Wiederaufnahme bestehender Abläufe; es ist keine Einrichtungs- oder Übertragungsliste für Joachim.

- Vor einer Übertragung zuerst `AGENTS.md`, diese Dokumentation und den vorhandenen Status lesen. Bereits bekannte Pfade, Repositorys und bestätigte Übertragungswege wiederverwenden.
- Eine vorübergehende Zugangssperre ist ein offener Zugang, kein Anlass, eine neue Ordnerstruktur, zusätzliche Entwicklungsumgebung oder einen neuen Standardweg einzuführen.
- Falls eine Anmeldung notwendig ist, Joachim genau diese Anmeldung im vorgesehenen Zugang vorlegen. Nach seiner Anmeldung den bereits beauftragten Ablauf eigenständig fortsetzen. Keine Kennwörter oder Anmeldecodes im Chat abfragen.
- Joachims Mitwirkung auf den tatsächlich nötigen Anmelde- oder Freigabeschritt begrenzen. Keine vorbereitenden Strukturaufgaben oder wiederholten inhaltlichen Bestätigungen verlangen, wenn Ziel und Auftrag bereits feststehen.
- Eine notwendige Abweichung vom bestehenden Weg sachlich begründen und mit Quelle, Ziel und Ergebnis dokumentieren. Neue dauerhafte Ablagen oder Zugriffsmodelle nicht aus einem fehlgeschlagenen Anmeldeversuch ableiten.
- Einen vorbereiteten Zwischenstand, eine Dateiübertragung und eine öffentliche Veröffentlichung immer getrennt ausweisen. Die Dokumentation im vorhandenen Projekt und die vorhandene geteilte Dokumentdatei fortschreiben.

Die weiterhin beauftragte Reihenfolge ist: GitHub-Anmeldung vorlegen, den vorbereiteten Branch übertragen und prüfen; danach den bestehenden Hetzner-Zugang herstellen, die ausstehende Browserprüfung abschließen und Funktion sowie Agenda veröffentlichen und nachprüfen. Ein aktuell fehlender Zugang bleibt ausdrücklich offen, bis er nachweislich funktioniert.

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
| GitHub: [JoachimEisenrieth/flashterm-stage](https://github.com/JoachimEisenrieth/flashterm-stage) | Gemeinsame, vom einzelnen Rechner unabhängige Git-Historie. | Repository erreichbar; Übernahme der neuen Commits noch nicht bestätigt. |
| Mac-Projektordner | Dauerhaft verfügbare lokale Arbeitskopie zum Lesen und Weiterentwickeln. | Der Finder-Screenshot vom 26.11.2026 bestätigt `/Users/joachimeisenrieth/Development` als Basisordner; geöffnet ist darin `flashterm Homepage`. Die bestehende Stage-Ablage wird vor einer Übernahme geprüft und weiterverwendet. Historisch belegt ist `/Users/joachimeisenrieth/Development/flashterm STAGE`. |
| Aktives `demo/` im Repository | Bearbeitbare Fassung der öffentlichen Demo. | Enthält die neue Ergebnisübersicht und die ergänzte Entwicklungsagenda. |
| `releases/demo-2026-11-26/` | Unveränderlicher Nachweis des vorherigen öffentlichen Releases und Rückweg. | Historischer Snapshot bleibt unverändert. |
| `/workspace/shared/` | Dateiaustausch zwischen dieser Arbeitsumgebung und dem bereitgestellten Browser. | Technischer Zwischenort für Uploads; keine Ablage auf dem Mac und kein Veröffentlichungsnachweis. |
| Hetzner-Webhosting | Auslieferung der öffentlichen Website und Demo. | Der bestätigte aktuelle Weg führt über konsoleH und WebFTP. |
| [Öffentliche Demo](https://www.flashterm.eu/demo/?ui=de&source=de-DE&target=en-US) | Für Besucher sichtbarer Funktionsstand. | Zuletzt am 26.11.2026 um 19:30:30 Uhr gegen den vorherigen Release geprüft. Die neue Ergebnisübersicht war dort noch nicht vorhanden. |

Die Server-Anwendung in der Repository-Wurzel und die aktive öffentliche Demo unter `demo/` sind unterschiedliche Fassungen. Für die öffentliche Demo werden gezielt Dateien aus `demo/` verwendet. Die Wurzeldateien werden nicht pauschal darüberkopiert.

## 3. Übersicht der Übertragungswege

| Von → nach | Übertragungsweg | Zweck und aktueller Zustand |
| --- | --- | --- |
| Bearbeitete Dateien → lokale Git-Historie | Commit | Änderungen nachvollziehbar festhalten. Funktion und Agenda sind committet. |
| Arbeitskopie → GitHub | `git push` | Branch auf GitHub sichern. Beauftragt; Schreibanmeldung noch nicht abgeschlossen. |
| GitHub → zusätzliche Arbeitskopie | `git clone` | Nur bei tatsächlich benötigter zusätzlicher Kopie; kein Standardersatz für einen vorhandenen Projektordner. Für den neuen Stand setzt dies einen bestätigten Push voraus. |
| GitHub → vorhandene Mac-Arbeitskopie | Fetch und bewusste Übernahme | Neue Commits holen und lokale Arbeit berücksichtigen. Der vorhandene Mac-Ordner muss vorher geprüft werden. |
| Diese Arbeitsumgebung → Mac | Vorbereitete Git-Projektkopie als ZIP | Transportreserve des Stands `f76a07b`, bereits erstellt. Keine neue führende Ablage und kein Auftrag an Joachim, eine zusätzliche Projektstruktur einzurichten. Die tatsächliche Übernahme auf dem Mac bleibt offen. |
| Geprüftes Demo-Paket → Hetzner | WebFTP in konsoleH | Nur die vorgesehenen Laufzeitdateien austauschen. Der letzte Öffnungsversuch der Dateiverwaltung meldete „Anmeldung fehlgeschlagen“. |
| Hetzner → Browser beziehungsweise Prüfwerkzeug | Öffentliche HTTPS-Abrufe | Ausgelieferte Dateien und sichtbares Verhalten nachprüfen. Dieser Leseweg veröffentlicht selbst nichts. |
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

Der Funktions- und Agenda-Stand ist `7f0237944bd086bb99bafed193e8e3d883cdc06c` auf dem Branch `codex/result-summary-20261126`. Die ergänzende Übertragungsdokumentation kann in einem späteren Commit desselben Branchs liegen; die genaue Paketversion ist deshalb immer mit `git log -1` beziehungsweise dem Paket-Prüfprotokoll festzustellen.

Für die Funktionsänderung sind 260 von 260 automatisierten Tests bestanden, darunter zwölf neue gezielte Prüfungen. Die anschließende Agenda-Ergänzung wurde auf JavaScript-Syntax und die erzeugten deutschen und englischen Inhalte geprüft. Der Test mit ersetztem DOM und Sanitizer bestätigt keine reale Layout- oder Screenreader-Abnahme. Die Browser-Sichtprüfung der neuen Fassung bleibt offen.

### Zugänge und noch ausstehende Übernahmen

- **GitHub:** Lesen des Repositorys war möglich. Der Push wurde mangels Schreibanmeldung nicht ausgeführt. Der anschließend begonnene Anmeldevorgang wurde nicht abgeschlossen; der Gerätecode lief ab. Für den neuen Branch ist noch kein bestätigter GitHub-Stand vorhanden.
- **Hetzner:** Die konsoleH-Verwaltung war angemeldet. Die Anmeldung der daraus geöffneten WebFTP-Dateiverwaltung schlug fehl. Eine offene Hosting-Verwaltung allein bestätigt daher keinen funktionierenden Dateizugriff.
- **Mac:** Der Basisordner `/Users/joachimeisenrieth/Development` ist durch den vom Nutzer bereitgestellten Finder-Screenshot bestätigt. In dieser Sitzung besteht weiterhin kein direkter Zugriff auf das Dateisystem des Mac; dort wurde noch keine neue Stage-Kopie abgelegt.
- **Öffentliche Demo:** Die neue Ergebnisübersicht und der neue Agenda-Eintrag sind noch nicht als veröffentlicht bestätigt. Die erfolgreiche öffentliche Vorabprüfung vom 26.11.2026 um 19:30:30 Uhr zeigte weiterhin die Vorgängerdateien; das neue Hilfsmodul war noch nicht vorhanden.

Der Auftrag zum Speichern und Veröffentlichen liegt bereits vor. Fehlende technische Zugänge sind von einer fehlenden inhaltlichen Freigabe zu unterscheiden.

## 5. Bestehende Mac-Ablage und vorbereitete Transportkopie

Der bestätigte Basisordner ist `/Users/joachimeisenrieth/Development`. Im Finder-Screenshot ist darin `flashterm Homepage` geöffnet. Als vorhandener Stage-Projektpfad ist `/Users/joachimeisenrieth/Development/flashterm STAGE` historisch dokumentiert; seine heutige Identität und sein Git-Stand müssen beim tatsächlichen Zugriff geprüft werden. Das Homepage-Projekt ist kein Ziel für die Stage-Dateien.

Der Wunsch nach einer Version im Code-Ordner bleibt bestehen. Die Assistenz prüft zuerst die vorhandene Stage-Arbeitskopie und übernimmt den beauftragten Stand dort nachvollziehbar. Ohne Dateizugriff wird die Übernahme als offen dokumentiert. Daraus entsteht keine neue Einrichtungsaufgabe für Joachim.

Die bereits vorbereitete ZIP `flashterm-stage-Codekopie-2026-11-26-f76a07b.zip` enthält eine unabhängig geprüfte Git-Arbeitskopie mit Quellen und erreichbarer Branch-Historie. Sie bleibt eine Transportreserve dieses datierten Stands. Ihr enthaltener Ordnername ist eine Paketkennzeichnung und legt keinen neuen dauerhaften Projektordner fest. Die hier fortgeschriebene Dokumentation ersetzt die ältere Dokumentfassung innerhalb dieser unveränderten ZIP.

Die Transportkopie enthält keine lokale `config.js`, keine ursprüngliche Git-Zugangskonfiguration und keine ignorierten Arbeitsdateien. Ihr `origin` verweist auf die bekannte GitHub-Adresse; dies bestätigt weder eine Anmeldung noch eine Synchronisation.

Beim Zugriff auf die vorhandene Mac-Arbeitskopie prüft die Assistenz Pfad, Repository, Branch, letzten Commit und uncommittete Änderungen. Anschließend werden die beauftragten Commits gezielt übernommen. Neue Commits holen, lokale Änderungen berücksichtigen und das Ergebnis prüfen gehören zur technischen Durchführung durch die Assistenz. Ein neuer Clone ist nur bei einem konkret festgestellten Bedarf an einer zusätzlichen Arbeitskopie vorgesehen.

### GitHub-Übertragung abschließen

Nach funktionierender Anmeldung und Prüfung des beabsichtigten Branchs:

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

### Prüfung vor und nach dem Austausch

Vor dem Austausch werden die bestehenden öffentlichen Dateien gegen die gesicherten Vorgänger abgeglichen. Ein späterer Veröffentlichungsversuch darf sich nicht allein auf den alten Abgleich von 19:30 Uhr verlassen. Zwischenzeitliche Änderungen sind zuerst zu klären.

Die neue Darstellung wird vor der Freigabe zur Veröffentlichung im Browser geprüft: Deutsch und Englisch, Inspector und Übersetzungshilfe, eine schmale und eine breite Ansicht, Text leeren sowie ein Lauf ohne Treffer. Die bisher blockierte interne Vorschau gilt nicht als bestandene Sichtprüfung.

Nach dem Austausch werden die fünf ausgelieferten Dateien per HTTPS mit ihren vorgesehenen Prüfsummen verglichen. Anschließend werden Ergebnisübersicht, Sprach- und Moduswechsel sowie der neue Agenda-Eintrag direkt in der öffentlichen Demo geprüft. Erst dann werden der Status „veröffentlicht“, Zeitpunkt und zugehöriger Commit dokumentiert.

### Rückweg

Falls die veröffentlichte Ergänzung einen Fehler zeigt, werden die vier Vorgängerdateien in dieser Reihenfolge wiederhergestellt:

1. bisherige `demo.js`;
2. bisherige `flashterm.js`;
3. bisherige `json/translations.json`;
4. bisherige `flashterm.css`.

Für das neue Hilfsmodul gibt es keinen Vorgänger. Nach Wiederherstellung des alten Controllers wird es nicht mehr importiert und kann zunächst unbenutzt liegenbleiben. Historische Release-Snapshots und bereits vorhandene Rückfallkopien werden erhalten.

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
- [Öffentlicher Vorabgleich vom 26. November](verification/result-summary-prepublish-2026-11-26.json).
- [Prüfnachweis der Ergebnisübersicht](verification/result-summary-2026-11-26.json).
- [Beschreibung der Ergebnisübersicht und Agenda](result-summary-2026-11-26.md).
- [Entwicklung der aktiven Demo](demo-development.md).
- [Historischer Release und Rückweg](../releases/demo-2026-11-26/README.md), einschließlich [erfolgreicher damaliger Veröffentlichungsprüfung](../releases/demo-2026-11-26/evidence/postpublish.json).

Der aktuelle Mac-Basisordner ist durch den vom Nutzer am 26.11.2026 bereitgestellten Finder-Screenshot belegt. Historisch bekannte weitere Mac-Pfade und die beobachteten Zugangsfehler sind als solche gekennzeichnet. Zugangsdaten und abgelaufene Anmeldecodes werden nicht in diese Dokumentation übernommen.
