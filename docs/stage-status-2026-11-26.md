# flashterm Stage – Entwicklungsstand am 26. November 2026

**Fortsetzung am selben Tag:** Die unten noch als nächster Vorschlag beschriebene Ergebnisübersicht wurde inzwischen in der aktiven Arbeitskopie umgesetzt und intern geprüft. Sie ist noch nicht veröffentlicht. Der ergänzende Stand und die offene Browser-Sichtprüfung sind in [result-summary-2026-11-26.md](result-summary-2026-11-26.md) dokumentiert.

## Veröffentlicht

Die öffentliche [Demo](https://www.flashterm.eu/demo/?ui=de&source=de-DE&target=en-US) enthält die heutige Auswertung der fachlichen Rückmeldungen: ausgewählte deutsche Wortformen, bessere Trefferreihenfolge, abgesicherte Navigation, die Bezeichnung „Übersetzungshilfe“ und den Bereich zur offenen Entwicklung mit Rückmeldungslink.

Der Austausch von sieben Dateien wurde um **17:25:57 Uhr MEZ** mit Ergebnis **PASS** bestätigt. Jede Datei stimmt mit der vorbereiteten Fassung überein; die sechs Rückfallkopien wurden ebenfalls geprüft. Datenquelle und Einstellungen wurden beibehalten. Der öffentliche Fungi-Snapshot vom 20. November enthält **61 Begriffe, 343 Termeinträge, sieben Inhaltssprachen und 24 Bilder**.

Quelle: [Veröffentlichungsnachweis](../releases/demo-2026-11-26/evidence/postpublish.json).

## Git-Abschluss und Arbeitsgrundlage

Der Git-Abschluss erfasst die bisherigen sechs geänderten Dateien und die drei neuen Quell-/Testdateien gemeinsam. Insbesondere gehört `src/app/search-ranking.js` dazu, weil `flashterm.js` dieses Modul importiert.

Zum Abschluss gehört außerdem der [vollständige öffentliche Release-Snapshot](../releases/demo-2026-11-26/README.md) mit allen 61 Laufzeit-, Daten- und Bilddateien, den sechs Vorgängerdateien sowie den Prüf- und Veröffentlichungsnachweisen. Damit ist die Wiederherstellung unabhängig von ignorierten `outputs/`-Ordnern möglich.

Die öffentliche Demo und die ältere Server-Basis `ad45804` unterscheiden sich bereits vor der heutigen Evaluierung. Die Demo besitzt unter anderem einen zweisprachigen Inspector und zusätzliche Module für Anzeige, Exporte und sichere HTML-Darstellung. Die gemeinsame Anwendung in der Repository-Wurzel wird durch den Abschluss nicht pauschal mit Demo-Dateien überschrieben. Das datierte Release bleibt der genaue Bezugspunkt für die öffentliche Fassung.

## Prüfung

Historisch dokumentiert sind:

- 248 von 248 Stage-Tests;
- sechs von sechs Demo-Navigationstests;
- 17 von 17 Integrationsprüfungen mit dem tatsächlichen öffentlichen Datenbestand;
- anschließend vier gezielte Proben und eine Syntaxprüfung für die zusätzliche Absicherung der Hinweisinitialisierung.

Die Ergebnisse und ihre zeitlichen Grenzen stehen im [historischen Integrationsbericht](../releases/demo-2026-11-26/evidence/integration-review.md). Eine Prüfung der tatsächlichen Browserdownloads ist damit nicht behauptet.

Für den Git-Abschluss wurde die vorhandene Stage-Testsuite um **18:28 Uhr MEZ erneut ausgeführt: 248 von 248 Tests bestanden**. Zusätzlich wurden 33 JavaScript-Dateien auf Syntax und acht JSON-Dateien auf gültige Struktur geprüft. Alle 61 Demo-Dateien stimmen bytegenau mit der vorbereiteten veröffentlichten Fassung überein. Aus dem Snapshot und den sechs Vorgängerdateien lassen sich alle 60 Laufzeitdateien des vorherigen Demo-Stands bytegenau herstellen. Die neuen Nachweise stehen in [git-close-verification.json](../releases/demo-2026-11-26/evidence/git-close-verification.json); historische Berichte bleiben unverändert.

## Nächster kleiner fachlicher Vorschlag

**Die Ergebnisübersicht unterscheidet verständlich zwischen angezeigten Benennungen beziehungsweise Einträgen und ihren Fundstellen im Text.** Dieser Punkt ist ein aus den heutigen Prüfergebnissen abgeleiteter Vorschlag; er ist noch nicht umgesetzt oder veröffentlicht.

In den beiden Evaluationstexten kommen jeweils zwei unterschiedliche Benennungen desselben Begriffs vor. Der erste Text enthält sechs Fundstellen, der zweite drei. Die Oberfläche und die Exporte zählen bereits auf unterschiedlichen, jeweils begründeten Ebenen. Eine ausdrückliche Zusammenfassung kann diese Unterscheidung verständlicher machen.

| Interner Abnahmefall | Erwartung |
| --- | --- |
| Evaluationstext 1 | Zwei angezeigte Benennungen beziehungsweise Einträge, sechs Fundstellen. |
| Evaluationstext 2 | Zwei angezeigte Benennungen beziehungsweise Einträge, drei Fundstellen. |
| Gemischter Deutsch/Englisch-Text im Inspector | Sechs gruppierte Zeilen, sieben Fundstellen; keine Verdopplung auf zehn sprachbezogene Rohzuordnungen. |
| Derselbe Text in der Übersetzungshilfe | Vier Einträge und fünf Fundstellen der Ausgangssprache. |
| Deutsche und englische Oberfläche | Verständliche Beschriftung und passende Einzahl/Mehrzahl. |

Die fachliche Bezeichnung muss der vorhandenen sprachübergreifenden Gruppierung entsprechen; eine Begriffsanzahl darf daraus nicht geraten werden. Die Zählung sollte dasselbe gruppierte Ergebnis wie Anzeige und Export verwenden. Die Prüfung erfolgt intern anhand der vorhandenen Beispiele; eine erneute Beauftragung der Evaluierenden ist dafür nicht erforderlich.

## Weiter offene Grenzen

Die Veröffentlichung enthält keine vollständigen grammatischen Metadaten. Flektierte Adjektive, beliebige Stammwechsel und sprachliche Mehrdeutigkeiten bleiben offen. Eine allgemeine Morphologieerweiterung ist deshalb ein separates fachliches Vorhaben und kein Bestandteil des heutigen Git-Abschlusses. Homepage-Wissensnetz, Kundeninstallationen und FileMaker-Datenpflege bleiben eigenständige Aufgaben.
