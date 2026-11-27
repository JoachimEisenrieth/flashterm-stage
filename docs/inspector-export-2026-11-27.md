# Inspector und Übersetzungshilfe: Prüfung tatsächlicher Export-Downloads

**Stand: 27. November 2026 · Ergebnis: bestanden im beschriebenen Prüfumfang mit 15 ursprünglichen Downloads in fünf Fällen sowie zwei zusätzlichen Live-XLSX-Prüfungen nach der Beschriftungsanpassung.**

Aus der veröffentlichten STAGE-Demo wurden am 27. November um **00:08 und 00:10 Uhr MEZ** die ersten sechs Excel-, CSV- und JSON-Dateien heruntergeladen. Um **00:35 Uhr MEZ** folgten neun weitere Dateien aus dem englischen Inspector und der Übersetzungshilfe mit deutscher und englischer Oberfläche. Alle Downloads wurden über die Schaltflächen der Anwendung ausgelöst. Gewählt waren **Deutsch (de-DE)** und **Englisch (en-US)**; in der Übersetzungshilfe war Deutsch die Ausgangs- und Englisch die Zielsprache.

Die Anzeige und alle exportierten Einträge, Bewertungen, Vorzugsbenennungen und Fundstellenzahlen stimmen in den fünf beschriebenen Fällen überein. Alle fünf Excel-Dateien wurden zusätzlich unverändert importiert, ausgelesen und lesbar gerendert; die ZIP-/OOXML-Prüfung bestätigte deren Struktur und Zellwerte.

## Fortschreibung: einheitliche Excel-Beschriftung

**Veröffentlicht und durch zwei zusätzliche Live-Downloads bestätigt.** Der zu GitHub übertragene Quellstand `1996f57a25acca91f17e860192a5701156c5915b` verwendet auch in Excel die vorhandenen Texte „Eintrag/Einträge“ und „entry/entries“ sowie die richtige Einzahl und Mehrzahl von „Fundstelle/occurrence“. Die öffentliche Entwicklungsagenda zeigt die Ergänzung auf Deutsch und Englisch mit dem Datum **27.11.2026** beziehungsweise **27 November 2026**.

Die tatsächliche Excel-Funktion bestand neun gezielte Prüfungen im Arbeitsspeicher: Einzahl 1/1 und Mehrzahl 2/6 in beiden Modi und Oberflächensprachen sowie einen synthetischen Fall mit zwei „Bank“-Begriffen an derselben Textstelle. Gegenüber dem vorherigen Controller änderte sich bei fester Vergleichszeit ausschließlich die Ergebnisbeschriftung in Zelle B5; übrige Zellwerte, Strukturen und Schreiboptionen blieben gleich. Der [technische Prüfnachweis](verification/excel-wording-2026-11-27.json) enthält die Einzelbefunde. Dies sind keine zusätzlichen Browserdownloads.

Die Fundstellenzahl im Export bleibt die Summe der Fundstellenzähler aller Ergebniszeilen. Bei den zwei synthetischen „Bank“-Begriffen ergibt sie weiterhin **2 Einträge · 2 Fundstellen**, während die Oberfläche die gemeinsam verwendete Textposition einmal zählt: **2 Einträge · 1 Fundstelle**. Vereinheitlicht wird die Beschriftung; diese bestehende Zählersemantik bleibt erhalten.

Nach der Veröffentlichung wurden zwei neue Excel-Dateien über die tatsächlichen Schaltflächen der öffentlichen Demo heruntergeladen:

| Live-Fall | Eingabe | Ergebnis in B5 | Tabelleninhalt | Erstellungszeit, MEZ |
|---|---|---|---|---|
| [Inspector, Deutsch](verification/excel-wording-2026-11-27-inspector-de-singular.xlsx) | `Myzel` | `1 Eintrag · 1 Fundstelle` | Eine Zeile: Myzel, Anzahl 1; sechs Spalten | 27.11.2026, 01:04 |
| [Translation aid, Englisch](verification/excel-wording-2026-11-27-translator-en-plural.xlsx) | `Myzel Myzel Myzel. Fruchtkörper Fruchtkörper Fruchtkörper.` | `2 entries · 6 occurrences` | Zwei Zeilen: Fruchtkörper und Myzel, Anzahl jeweils 3; vier Spalten | 27.11.2026, 01:05 |

Beide Originale bestanden den unveränderten Import mit Artifact Tool, den Zellwert- und ZIP-/OOXML-Abgleich sowie Rendering und visuelle Prüfung. Die gespeicherten Belegkopien sind bytegleich mit den Browserdownloads. Der [gesonderte Live-Nachweis](verification/excel-wording-live-2026-11-27.json) enthält außerdem den öffentlichen Hash-Abgleich der zwei aktiven Laufzeitdateien und ihrer zwei Rückfallkopien sowie die Beobachtungen beider Agenda-Fassungen. Die folgenden 15 Originaldownloads bleiben als historischer Prüfstand vor dieser Anpassung erhalten.

## Fall 1: wiederholte bevorzugte Benennungen

Eingabe: `Myzel Myzel Myzel. Fruchtkörper Fruchtkörper Fruchtkörper.`

Die Oberfläche zeigte **2 Einträge und 6 Fundstellen**. Alle drei Exportformate enthalten die folgenden zwei Ergebniszeilen:

| Gefundener Terminus | Bewertung | Anzahl | Deutsche Vorzugsbenennung |
|---|---|---:|---|
| Fruchtkörper | Bevorzugt | 3 | Fruchtkörper |
| Myzel | Bevorzugt | 3 | Myzel |

Damit bleiben sowohl die einzelnen Häufigkeiten als auch die Gesamtsumme erhalten. Die Excel-Metadaten nennen den Inspector, das eingestellte Sprachpaar und den Erstellungszeitpunkt `27.11.2026, 00:08`.

## Fall 2: alle drei Bewertungen

Eingabe: `Pilzwurzel Pilzgeflecht Myzel.`

Die Oberfläche zeigte **3 Einträge und 3 Fundstellen**. Die Downloads enthalten:

| Gefundener Terminus | Bewertung | Anzahl | Deutsche Vorzugsbenennung |
|---|---|---:|---|
| Pilzwurzel | Abgelehnt | 1 | Myzel |
| Pilzgeflecht | Alternative | 1 | Myzel |
| Myzel | Bevorzugt | 1 | Myzel |

Damit sind die drei Bewertungen und die vorgeschlagene Vorzugsbenennung für die abgelehnte und die alternative Benennung auch in den tatsächlichen Exporten bestätigt. Der Excel-Erstellungszeitpunkt lautet `27.11.2026, 00:10`.

## Fälle 3 bis 5: englischer Inspector und Übersetzungshilfe

Gemeinsame Eingabe: `Pilzwurzel Pilzgeflecht Myzel. Fruchtkörper Fruchtkörper.`

| Fall | Modus und Oberfläche | Bestätigte Anzeige |
|---|---|---|
| 3 | Inspector, Englisch | 4 entries · 5 occurrences |
| 4 | Übersetzungshilfe, Deutsch | 4 Einträge · 5 Fundstellen |
| 5 | Translation aid, Englisch | 4 entries · 5 occurrences |

Alle drei Anzeigen enthalten dieselben vier gefundenen Benennungen. Excel, CSV und JSON erhalten deren Bewertungen und Häufigkeiten vollständig:

| Gefundener Terminus | Bewertung DE / EN | Anzahl | Inspector: deutsche Vorzugsbenennung | Übersetzungshilfe: englische Zielbenennung |
|---|---|---:|---|---|
| Pilzwurzel | Abgelehnt / Rejected | 1 | Myzel | mycelium |
| Pilzgeflecht | Alternative / Alternative | 1 | Myzel | mycelium |
| Fruchtkörper | Bevorzugt / Preferred | 2 | Fruchtkörper | fruiting body |
| Myzel | Bevorzugt / Preferred | 1 | Myzel | mycelium |

Die Oberfläche beginnt jeweils mit der abgelehnten, dann der alternativen und zuletzt den bevorzugten Benennungen. Der Inspector exportiert dieselbe Reihenfolge. Die Übersetzungshilfe exportiert dagegen zunächst **Fruchtkörper, Myzel**, anschließend **Pilzgeflecht, Pilzwurzel**. Diese bestehende Sortierung wurde berücksichtigt: Der Inhaltsabgleich erfolgt anhand der Benennung, Bewertung, Vorzugsbenennung und Anzahl, nicht anhand gleicher Zeilennummern.

Die CSV-Dateien der deutschen und englischen Übersetzungshilfe sind **byteidentisch**; dasselbe gilt für ihre JSON-Dateien. Der Wechsel der Oberflächensprache verändert deren technische Daten nicht. Die Daten bestätigen dabei auch den Zweck der Übersetzungshilfe: Sie liefert die bevorzugten englischen Benennungen `mycelium` und `fruiting body`.

## Unterschiede der Exportformate

Alle CSV- und JSON-Dateien wurden eingelesen und Feld für Feld mit den erwarteten Werten verglichen. CSV verwendet UTF-8 mit BOM, Semikolon und CRLF-Zeilenumbrüche; Umlaute bleiben korrekt erhalten. JSON enthält numerische Zähler.

**Inspector:** Excel und CSV führen sechs lokalisierte Spalten: gefundener Terminus, Bewertung, Anzahl, Treffersprachen sowie die deutsche und englische Vorzugsbenennung. Mit englischer Oberfläche heißen sie `Found term`, `Rating`, `Count`, `Match languages`, `Preferred designation (German)` und `Preferred designation (English)`. JSON enthält zusätzlich die Begriffs-ID und ordnet jeder tatsächlichen Treffersprache ihre Vorzugsbenennung zu; das Feld `categoryLabel` folgt der Oberflächensprache.

Die englische Inspector-Spalte ist in diesen Eingaben **bewusst leer**. Die gefundenen Benennungen gehören ausschließlich zur deutschen Treffersprache. Die Auswahl von Englisch als zweiter Inhaltssprache ergänzt im Inspector keine automatische englische Übersetzung.

**Übersetzungshilfe:** CSV verwendet in beiden Oberflächensprachen dieselben technischen Spalten `term`, `category`, `count`, `preferredDesignation`, `termLanguage` und `preferredDesignationLanguage`. JSON nennt die Treffersprache als `language` und enthält außerdem `preferredTranslation` sowie `translationLanguage`; es verwendet hier weder die Begriffs-ID noch die Sprachlisten des Inspector-Schemas. In diesen Fällen sind `preferredDesignation` und `preferredTranslation` jeweils die bevorzugte englische Benennung. Diese bestehenden Schemaunterschiede sind beim Weiterverarbeiten zu beachten.

## Excel-Prüfung der ursprünglichen fünf Fälle

Die beiden ursprünglichen XLSX-Dateien aus den Fällen 1 und 2 wurden mit **Artifact Tool** importiert, ausgelesen und gerendert. Beide Darstellungen waren vollständig lesbar. Zusätzlich wurden die ZIP-/OOXML-Strukturen direkt geprüft: gültige Archivprüfsummen, korrekt lesbare Umlaute, numerische Anzahlzellen, keine Formeln und die zusammengeführte Überschrift `A1:F1`. Die Filterbereiche sind als `A7:F9` beziehungsweise `A7:F10` hinterlegt. Die Quelldateien blieben byteweise unverändert.

Die drei zusätzlichen Excel-Originale aus den Fällen 3 bis 5 bestanden dieselbe Prüfung. Zellinhalte, Bewertungen, Zielbenennungen, Metadaten und lokalisierte Beschriftungen stimmen vollständig; die Darstellungen sind lesbar und die Quelldateien blieben bytegleich. Der Inspector enthält sechs Spalten mit Filterbereich `A7:F11`. Die Übersetzungshilfe enthält vier Spalten mit Filterbereich `A7:D11`: deutsch „Gefundener Terminus“, „Bewertung“, „Anzahl“, „Vorzugsbenennung“ beziehungsweise englisch „Found term“, „Rating“, „Count“, „Preferred designation“. Die Erstellungszeit wird passend zur Oberfläche als `27.11.2026, 00:35` beziehungsweise `27 Nov 2026, 00:35` angezeigt.

Die Zähler sind **aggregierte Fundstellenzahlen je Eintrag**. Die geprüften Eingaben ergeben 3 + 3, 1 + 1 + 1 beziehungsweise 1 + 1 + 2 + 1 Fundstellen. Positionsangaben und einzelne Textkontexte sind kein Bestandteil dieser Exportdateien.

## Redaktionelle Beobachtung und Grenzen

In den ursprünglichen Downloads von 00:08 bis 00:35 Uhr verwendete die Excel-Zusammenfassung **„unterschiedliche Termini“** beziehungsweise **„distinct terms“**, während die Oberfläche bereits **„Einträge“** beziehungsweise **„entries“** verwendete. Diese historische Beobachtung führte zur oben beschriebenen Beschriftungsanpassung. Die damaligen Dateien bleiben unverändert erhalten.

Der Nachweis der 15 Downloads gilt für **die fünf benannten Fälle mit de-DE/en-US**: zwei Fälle im deutschen Inspector sowie jeweils einen im englischen Inspector und in der Übersetzungshilfe mit deutscher beziehungsweise englischer Oberfläche. Er belegt keine vollständige Abnahme sämtlicher Exportvarianten. Weitere Sprachpaare und die Rückrichtung Englisch → Deutsch, Homonyme und überlappende Einträge, mehrsprachig identische Treffer, große oder leere Ergebnisse, mobile Darstellung und echte Screenreader-Nutzung sind durch diesen Download-Audit nicht abgedeckt. Die separate synthetische „Bank“-Prüfung bestätigt ausschließlich die erhaltene Zählersemantik im Arbeitsspeicher.

**Die native Microsoft-Excel-Anwendung wurde nicht getestet.** Import und Darstellung erfolgen mit Artifact Tool; die interaktive Filterbedienung in Excel wurde nicht ausgeführt.

## Belege

Die ursprünglichen 15 Downloadkopien tragen zur eindeutigen Zuordnung bewusst beschreibende Belegnamen; die beiden späteren XLSX-Originale sind oben in der Fortschreibung verlinkt:

- Fall 1: [Excel](verification/inspector-export-2026-11-27-baseline.xlsx), [CSV](verification/inspector-export-2026-11-27-baseline.csv), [JSON](verification/inspector-export-2026-11-27-baseline.json).
- Fall 2: [Excel](verification/inspector-export-2026-11-27-bewertungen.xlsx), [CSV](verification/inspector-export-2026-11-27-bewertungen.csv), [JSON](verification/inspector-export-2026-11-27-bewertungen.json).
- Fall 3, Inspector Englisch: [Excel](verification/export-i18n-2026-11-27-inspector-en.xlsx), [CSV](verification/export-i18n-2026-11-27-inspector-en.csv), [JSON](verification/export-i18n-2026-11-27-inspector-en.json).
- Fall 4, Übersetzungshilfe Deutsch: [Excel](verification/export-i18n-2026-11-27-translator-de.xlsx), [CSV](verification/export-i18n-2026-11-27-translator-de.csv), [JSON](verification/export-i18n-2026-11-27-translator-de.json).
- Fall 5, Translation aid Englisch: [Excel](verification/export-i18n-2026-11-27-translator-en.xlsx), [CSV](verification/export-i18n-2026-11-27-translator-en.csv), [JSON](verification/export-i18n-2026-11-27-translator-en.json).
- Zuordnung, Prüfsummen und technische Einzelbefunde: [ursprünglicher Nachweis für Fälle 1 und 2](verification/inspector-export-2026-11-27.json) und [ergänzender Nachweis für Fälle 3 bis 5](verification/export-i18n-2026-11-27.json).
