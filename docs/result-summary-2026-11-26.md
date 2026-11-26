# Ergebnisübersicht: Einträge und Fundstellen

Stand: 26. November 2026, nach dem Git-Abschluss `96fe202`.

**Umgesetzt und intern geprüft; noch nicht veröffentlicht.** Die Browser-Sichtprüfung steht wegen einer nicht erreichbaren internen Vorschau noch aus.

## Sichtbares Verhalten

Inspector und Übersetzungshilfe zeigen oberhalb der Ergebnistabelle eine Zusammenfassung wie **„2 Einträge · 6 Fundstellen“** beziehungsweise **„2 entries · 6 occurrences“**. Einzahl, Mehrzahl und ein Ergebnis ohne Treffer werden in beiden Oberflächensprachen korrekt formuliert. Der vorhandene Live-Bereich für Screenreader erhält denselben Text; die sichtbare Kopie wird nicht zusätzlich angesagt.

Die bisherige Tabellenüberschrift „Gefundene Termini (Anzahl)“ lautet nun „Gefundene Benennungen“ beziehungsweise „Found terms“. Die Fundstellenzahlen je Eintrag bleiben in den vorhandenen aufklappbaren Zeilen sichtbar. Beim Löschen des Textes wird die Übersicht entfernt; ein tatsächlicher Analyselauf ohne Treffer zeigt **„0 Einträge · 0 Fundstellen“** mit der vorhandenen Leermeldung.

## Fachliche Zählweise

**Einträge** sind die tatsächlich dargestellten Ergebniszeilen nach der bereits vorhandenen Inspector-Gruppierung. Eine Schreibweise kann zu verschiedenen Begriffen gehören und deshalb mehrere Einträge ergeben. Umgekehrt können Schreibweisen desselben Begriffs aus mehreren Sprachen gemeinsam dargestellt werden. Die Übersicht behauptet daher keine Anzahl unterschiedlicher Wörter oder Begriffe.

**Fundstellen** sind eindeutige Textpositionen, bestimmt durch Anfang und Ende der erkannten Stelle. Jede Position wird in der Gesamtübersicht einmal gezählt. Ein einzelnes „Bank“, das zwei Begriffen zugeordnet wird, ergibt beispielsweise **„2 Einträge · 1 Fundstelle“**. In diesem Fall erscheint zusätzlich:

> Mehrere Einträge können sich auf dieselbe Textstelle beziehen.

Die einzelnen Zeilen behalten ihre jeweiligen Zuordnungen. Auch die bestehenden Exportdaten und deren Zeilenzähler bleiben erhalten. Bei Mehrdeutigkeit kann deshalb die Summe der Zeilenzähler größer sein als die Zahl eindeutiger Textpositionen in der neuen Übersicht. Erkennungsregeln, Terminologiebewertungen und Datenbestand wurden für diese Ergänzung nicht verändert.

## Abnahmeergebnisse

| Fall | Ergebnis |
| --- | --- |
| Evaluationstext 1, beide Modi | 2 Einträge · 6 Fundstellen |
| Evaluationstext 2, beide Modi | 2 Einträge · 3 Fundstellen |
| Gemischter Deutsch/Englisch-Text im Inspector | 6 Einträge · 7 Fundstellen |
| Derselbe Text in der Übersetzungshilfe | 4 Einträge · 5 Fundstellen |
| Spore/spore, gleicher Begriff in zwei Sprachen | 1 Eintrag · 2 Fundstellen |
| Bank, zwei Begriffe an einer Textposition | 2 Einträge · 1 Fundstelle |
| Keine erkannte Benennung | 0 Einträge · 0 Fundstellen |

**12 von 12 gezielten Tests** prüfen die beiden Sprachfassungen, die beiden Zusammenfassungsmodule, echte Erkennung und Gruppierung sowie den von `displayMinedTerms` erzeugten sichtbaren Text und Live-Text. Der tatsächliche öffentliche Fungi-Datensatz und die bereits dokumentierten Evaluationstexte werden verwendet.

Die gesamte Stage-Testsuite wurde anschließend um **19:08 Uhr MEZ** ausgeführt: **260 von 260 Tests bestanden**, keine übersprungenen oder fehlgeschlagenen Tests. Syntax und Übersetzungsdateien wurden geprüft. Alle 74 Prüfsummeneinträge des historischen Releases bleiben gültig. Der vollständige Nachweis liegt in [verification/result-summary-2026-11-26.json](verification/result-summary-2026-11-26.json).

## Umfang und Arbeitsort

Die neue aktive Arbeitskopie liegt unter `demo/`. Die Funktionsänderung umfasst gegenüber der bestätigten öffentlichen Fassung vier Laufzeitdateien:

1. `src/app/mining-result-summary.js` - neue gemeinsame Zählung und Formulierung;
2. `json/translations.json` - deutsche und englische Texte;
3. `flashterm.css` - Darstellung der sichtbaren Zusammenfassung;
4. `flashterm.js` - Anbindung an die bestehenden Ergebnisansichten.

Auf ausdrücklichen Wunsch wird die öffentlich sichtbare Entwicklungsagenda mitgeführt. Dafür ergänzt `demo.js` in beiden Oberflächensprachen den Eintrag „Ergänzt · Ergebnisübersicht“ beziehungsweise „Added · Result summary“. Die vorhandenen offenen Grenzen der Erkennung bleiben benannt. Damit umfasst die vorbereitete Veröffentlichung **fünf Laufzeitdateien**; der Agenda-Eintrag wird nach dem neuen Controller bereitgestellt. Der oben verlinkte Prüfnachweis dokumentiert den zuvor geprüften Funktionsstand ohne diese zusätzliche Textänderung.

Die fachlich entsprechende Änderung ist auch in der älteren Server-Grundlage in der Repository-Wurzel enthalten. Publication, Bilder, Bewertungsregeln, Datenzugriff und historische Release-Dateien bleiben gleich.

## Offene Sichtprüfung und spätere Bereitstellung

Die Node-Prüfung ersetzt den DOM und reicht die Sanitizer-Ausgabe für den Controller-Test durch. Sie bestätigt deshalb nicht das tatsächliche Layout, DOMPurify-Verhalten oder reale Screenreader-Ansagen. Der bereitgestellte Browser konnte die interne Vorschau nicht erreichen; es wurde keine erfolgreiche Browserabnahme behauptet.

Vor einer Veröffentlichung sind die sichtbare Zusammenfassung auf breiten und schmalen Ansichten, beide Oberflächensprachen, ein Moduswechsel und das Leeren des Textes im Browser zu prüfen. Danach werden ausschließlich die fünf geänderten Laufzeitdateien gegen den dann aktuellen Webstand abgeglichen. Das neue Modul kommt zuerst, der darauf zugreifende Controller nach Übersetzungen und CSS; die aktualisierte Agenda in `demo.js` folgt abschließend. Der heutige öffentliche Stand kann aus `releases/demo-2026-11-26/demo/` wiederhergestellt werden. Veröffentlichung und Push zu GitHub sind inzwischen beauftragt, aber noch nicht abgeschlossen.
