# flashterm Stage – Entwicklungsstand am 26. November 2026

## Aktueller Stand – Fortschreibung am Abend

**Die Ergebnisübersicht und die ergänzte Entwicklungsagenda sind inzwischen veröffentlicht.** Der unabhängige HTTPS-Abgleich um **22:15:28 Uhr MEZ** bestätigte alle fünf neuen Laufzeitdateien. Die öffentliche Demo wurde ergänzend auf Deutsch und Englisch in beiden Arbeitsmodi sowie auf die Agenda geprüft. Der GitHub-Stand `4178e3f283db2e533acc6524fe0e378f1156301d` enthält Funktion, Agenda und die zuvor erstellte Übertragungsdokumentation; der vorliegende Abschlussnachweis folgt danach.

Der automatisierte Prüfstand beträgt **260 von 260 Tests einschließlich zwölf neuer gezielter Tests**. Die reale Browserprüfung der identischen Hetzner-Prüfkopie und der Live-Demo war bei **1348 CSS-Pixeln Breite** erfolgreich. **Eine echte schmale Ansicht und tatsächliche Screenreader-Ansagen bleiben ungeprüft.** Die ursprünglich vorgesehene Schmalprüfung ließ sich mit der verfügbaren Browsersteuerung nicht durchführen; die Veröffentlichung erfolgte mit dieser offengelegten Prüfgrenze. Die statische CSS-Prüfung ersetzt sie nicht.

Die temporäre Prüfkopie wurde nach der Abnahme in den bestehenden privaten Bereich verschoben. Ihre bisherige öffentliche URL lieferte um **22:17:37 Uhr MEZ HTTP 404**. Der historische Release bleibt unverändert; seine **74 Prüfsummeneinträge** wurden erneut vollständig bestätigt.

Aktuelle Quellen: [Ergebnisübersicht, Veröffentlichung und Grenzen](result-summary-2026-11-26.md), [öffentlicher Dateiabgleich und Aufräumen](verification/result-summary-postpublish-2026-11-26.json), [Browserbeleg](verification/result-summary-browser-2026-11-26.json).

## Vorherige Veröffentlichung – 17:25 Uhr

Mit der ersten heutigen Veröffentlichung erhielt die öffentliche [Demo](https://www.flashterm.eu/demo/?ui=de&source=de-DE&target=en-US) die Auswertung der fachlichen Rückmeldungen: ausgewählte deutsche Wortformen, bessere Trefferreihenfolge, abgesicherte Navigation, die Bezeichnung „Übersetzungshilfe“ und den Bereich zur offenen Entwicklung mit Rückmeldungslink. Die später ergänzte Ergebnisübersicht ist nicht Teil dieses historischen Sieben-Dateien-Nachweises.

Der Austausch von sieben Dateien wurde um **17:25:57 Uhr MEZ** mit Ergebnis **PASS** bestätigt. Jede Datei stimmt mit der vorbereiteten Fassung überein; die sechs Rückfallkopien wurden ebenfalls geprüft. Datenquelle und Einstellungen wurden beibehalten. Der öffentliche Fungi-Snapshot vom 20. November enthält **61 Begriffe, 343 Termeinträge, sieben Inhaltssprachen und 24 Bilder**.

Quelle: [Veröffentlichungsnachweis](../releases/demo-2026-11-26/evidence/postpublish.json).

## Git-Abschluss und Arbeitsgrundlage

Der Git-Abschluss erfasst die bisherigen sechs geänderten Dateien und die drei neuen Quell-/Testdateien gemeinsam. Insbesondere gehört `src/app/search-ranking.js` dazu, weil `flashterm.js` dieses Modul importiert.

Zum Abschluss gehört außerdem der [vollständige öffentliche Release-Snapshot](../releases/demo-2026-11-26/README.md) mit allen 61 Laufzeit-, Daten- und Bilddateien, den sechs Vorgängerdateien sowie den Prüf- und Veröffentlichungsnachweisen. Damit ist die Wiederherstellung unabhängig von ignorierten `outputs/`-Ordnern möglich.

Die öffentliche Demo und die ältere Server-Basis `ad45804` unterscheiden sich bereits vor der heutigen Evaluierung. Die Demo besitzt unter anderem einen zweisprachigen Inspector und zusätzliche Module für Anzeige, Exporte und sichere HTML-Darstellung. Die gemeinsame Anwendung in der Repository-Wurzel wird durch den Abschluss nicht pauschal mit Demo-Dateien überschrieben. Das datierte Release bleibt der genaue Bezugspunkt für die damalige öffentliche Fassung und den Rückweg; der später weiterentwickelte Stand liegt in `demo/`.

## Prüfung

Historisch dokumentiert sind:

- 248 von 248 Stage-Tests;
- sechs von sechs Demo-Navigationstests;
- 17 von 17 Integrationsprüfungen mit dem tatsächlichen öffentlichen Datenbestand;
- anschließend vier gezielte Proben und eine Syntaxprüfung für die zusätzliche Absicherung der Hinweisinitialisierung.

Die Ergebnisse und ihre zeitlichen Grenzen stehen im [historischen Integrationsbericht](../releases/demo-2026-11-26/evidence/integration-review.md). Eine Prüfung der tatsächlichen Browserdownloads ist damit nicht behauptet.

Für den Git-Abschluss wurde die vorhandene Stage-Testsuite um **18:28 Uhr MEZ erneut ausgeführt: 248 von 248 Tests bestanden**. Zusätzlich wurden 33 JavaScript-Dateien auf Syntax und acht JSON-Dateien auf gültige Struktur geprüft. Alle 61 Demo-Dateien stimmen bytegenau mit der vorbereiteten veröffentlichten Fassung überein. Aus dem Snapshot und den sechs Vorgängerdateien lassen sich alle 60 Laufzeitdateien des vorherigen Demo-Stands bytegenau herstellen. Die neuen Nachweise stehen in [git-close-verification.json](../releases/demo-2026-11-26/evidence/git-close-verification.json); historische Berichte bleiben unverändert.

## Historischer nächster Vorschlag – inzwischen umgesetzt

**Die Ergebnisübersicht unterscheidet verständlich zwischen angezeigten Einträgen und eindeutigen Fundstellen im Text.** Dieser aus den damaligen Prüfergebnissen abgeleitete Vorschlag wurde anschließend umgesetzt, geprüft und am selben Abend veröffentlicht. Die folgenden Beispiele dokumentieren seine fachliche Ausgangslage und die inzwischen erfüllten internen Abnahmefälle.

In den beiden Evaluationstexten kommen jeweils zwei unterschiedliche Benennungen desselben Begriffs vor. Der erste Text enthält sechs Fundstellen, der zweite drei. Die Oberfläche und die Exporte zählen bereits auf unterschiedlichen, jeweils begründeten Ebenen. Eine ausdrückliche Zusammenfassung kann diese Unterscheidung verständlicher machen.

| Interner Abnahmefall | Erwartung |
| --- | --- |
| Evaluationstext 1 | Zwei angezeigte Benennungen beziehungsweise Einträge, sechs Fundstellen. |
| Evaluationstext 2 | Zwei angezeigte Benennungen beziehungsweise Einträge, drei Fundstellen. |
| Gemischter Deutsch/Englisch-Text im Inspector | Sechs gruppierte Zeilen, sieben Fundstellen; keine Verdopplung auf zehn sprachbezogene Rohzuordnungen. |
| Derselbe Text in der Übersetzungshilfe | Vier Einträge und fünf Fundstellen der Ausgangssprache. |
| Deutsche und englische Oberfläche | Verständliche Beschriftung und passende Einzahl/Mehrzahl. |

Die umgesetzte Bezeichnung „Einträge“ entspricht den dargestellten Ergebniszeilen nach der vorhandenen sprachübergreifenden Gruppierung; sie behauptet keine Anzahl unterschiedlicher Begriffe. Die Gesamtzahl der Fundstellen zählt eindeutige Textpositionen einmal, auch wenn mehrere Einträge dieselbe Position betreffen. Die einzelnen Zeilen und Exporte behalten ihre Zuordnungen. Die Abnahme erfolgte intern anhand der vorhandenen Beispiele, ohne die Evaluierenden erneut zu beauftragen.

## Weiter offene Grenzen

Die Veröffentlichung enthält keine vollständigen grammatischen Metadaten. Flektierte Adjektive, beliebige Stammwechsel und sprachliche Mehrdeutigkeiten bleiben offen. Eine allgemeine Morphologieerweiterung ist deshalb ein separates fachliches Vorhaben und kein Bestandteil des heutigen Git-Abschlusses. Homepage-Wissensnetz, Kundeninstallationen und FileMaker-Datenpflege bleiben eigenständige Aufgaben.
