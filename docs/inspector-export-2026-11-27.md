# Inspector: Prüfung tatsächlicher Export-Downloads

**Stand: 27. November 2026 · Ergebnis: bestanden im beschriebenen Prüfumfang.**

Aus der veröffentlichten STAGE-Demo wurden am 27. November um **00:08 und 00:10 Uhr MEZ** jeweils Excel-, CSV- und JSON-Dateien über die Oberfläche heruntergeladen. Geprüft wurde der Inspector mit deutscher Oberfläche und den gewählten Inhaltssprachen **Deutsch (de-DE)** und **Englisch (en-US)**. Die tatsächlichen Dateien wurden mit den angezeigten Einträgen, Bewertungen, Vorzugsbenennungen und Fundstellenzahlen abgeglichen. Alle sechs Downloads stimmen in diesen Punkten mit der Oberfläche überein.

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

## Format- und Inhaltsprüfung

CSV und JSON wurden eingelesen und in beiden Fällen mit den erwarteten Werten verglichen. Excel und CSV führen sechs Spalten: gefundener Terminus, Bewertung, Anzahl, Treffersprachen sowie die deutsche und englische Vorzugsbenennung. JSON erhält die entsprechenden strukturierten Angaben einschließlich Kategorien und Zählern.

Die beiden originalen XLSX-Dateien wurden mit **Artifact Tool** importiert, ausgelesen und gerendert. Beide Darstellungen waren vollständig lesbar. Zusätzlich wurden die ZIP-/OOXML-Strukturen direkt geprüft: gültige Archivprüfsummen, korrekt lesbare Umlaute, numerische Anzahlzellen, keine Formeln und die zusammengeführte Überschrift `A1:F1`. Die Filterbereiche sind als `A7:F9` beziehungsweise `A7:F10` hinterlegt. Die Quelldateien blieben byteweise unverändert.

Die englische Inspector-Spalte ist bei beiden Eingaben **bewusst leer**. Die gefundenen Benennungen gehören ausschließlich zur deutschen Treffersprache. Der gruppierte Inspector-Export bildet die tatsächlich gefundenen Sprachen und deren Vorzugsbenennungen ab. Die Auswahl von Englisch als zweiter Inhaltssprache ergänzt hier keine automatische englische Übersetzung.

Die Zähler sind **aggregierte Fundstellenzahlen je Eintrag**. Diese beiden Fälle bestätigen die Summen 3 + 3 beziehungsweise 1 + 1 + 1. Positionsangaben und einzelne Textkontexte sind kein Bestandteil dieser Exportdateien; Sonderfälle mit überlappenden Einträgen oder mehrsprachig identischen Treffern wurden in diesem Durchgang nicht geprüft.

## Redaktionelle Beobachtung und Grenzen

Die Excel-Zusammenfassung verwendet weiterhin die bisherige Formulierung **„2 unterschiedliche Termini · 6 Fundstellen“** beziehungsweise **„3 unterschiedliche Termini · 3 Fundstellen“**. Die Oberfläche verwendet inzwischen **„Einträge“**. Diese redaktionelle Abweichung wurde dokumentiert; das bestehende Exportverhalten blieb unverändert.

Der Nachweis gilt für **diese zwei Fälle im deutschen Inspector**. Exporte mit englischer Oberfläche, aus der Übersetzungshilfe, weitere Sprachkombinationen, mobile Darstellung und weitere Sonderfälle bleiben offen. **Die native Microsoft-Excel-Anwendung wurde nicht getestet.** Import und Darstellung wurden mit Artifact Tool geprüft; die interaktive Filterbedienung in Excel wurde nicht ausgeführt.

## Belege

Die unveränderten Downloadkopien tragen zur eindeutigen Zuordnung bewusst beschreibende Belegnamen:

- Fall 1: [Excel](verification/inspector-export-2026-11-27-baseline.xlsx), [CSV](verification/inspector-export-2026-11-27-baseline.csv), [JSON](verification/inspector-export-2026-11-27-baseline.json).
- Fall 2: [Excel](verification/inspector-export-2026-11-27-bewertungen.xlsx), [CSV](verification/inspector-export-2026-11-27-bewertungen.csv), [JSON](verification/inspector-export-2026-11-27-bewertungen.json).
- Zuordnung und technische Einzelbefunde: [maschinenlesbarer Gesamtbeleg](verification/inspector-export-2026-11-27.json).
