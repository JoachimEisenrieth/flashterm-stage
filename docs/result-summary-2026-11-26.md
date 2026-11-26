# Ergebnisübersicht: Einträge und Fundstellen

Stand: 26. November 2026, nach der Veröffentlichung und dem Abschluss der temporären Prüfkopie. Alle Uhrzeiten sind MEZ.

**Veröffentlicht und im Browser in breiter Ansicht geprüft.** Die fünf öffentlichen Laufzeitdateien wurden um **22:15:28 Uhr** unabhängig per HTTPS geprüft und stimmen exakt mit der vorbereiteten Fassung überein. Die Funktion und die ergänzte Entwicklungsagenda sind im GitHub-Stand `4178e3f283db2e533acc6524fe0e378f1156301d` enthalten. Eine echte schmale Browseransicht und tatsächliche Screenreader-Ansagen bleiben ungeprüft.

Nachweise: [Öffentlicher Dateiabgleich und Aufräumen der Prüfkopie](verification/result-summary-postpublish-2026-11-26.json), [reale Browserprüfung und ihre Grenzen](verification/result-summary-browser-2026-11-26.json).

## Sichtbares Verhalten

Inspector und Übersetzungshilfe zeigen oberhalb der Ergebnistabelle eine Zusammenfassung wie **„2 Einträge · 6 Fundstellen“** beziehungsweise **„2 entries · 6 occurrences“**. Einzahl, Mehrzahl und ein Ergebnis ohne Treffer werden in beiden Oberflächensprachen korrekt formuliert. Der vorhandene Live-Bereich für Screenreader erhält denselben Text; die sichtbare Kopie trägt `aria-hidden="true"`, um eine zusätzliche Ansage zu vermeiden. Die tatsächliche Screenreader-Ausgabe wurde nicht geprüft.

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

Die gesamte Stage-Testsuite wurde anschließend um **19:08 Uhr** ausgeführt: **260 von 260 Tests bestanden**, darunter die zwölf gezielten Tests; keine Tests wurden übersprungen oder schlugen fehl. Syntax und Übersetzungsdateien wurden geprüft. Der Nachweis dieses automatisierten Prüfstands liegt in [verification/result-summary-2026-11-26.json](verification/result-summary-2026-11-26.json). Bei der Veröffentlichungsprüfung wurden außerdem alle **74 von 74 Prüfsummeneinträgen** des historischen Releases erneut bestätigt; dieser spätere Nachweis steht im [Veröffentlichungsbericht](verification/result-summary-postpublish-2026-11-26.json).

## Umfang und Arbeitsort

Die aktive Arbeitskopie liegt unter `demo/`. Die Funktionsänderung umfasst gegenüber der vorherigen öffentlichen Fassung von 17:25 Uhr vier Laufzeitdateien:

1. `src/app/mining-result-summary.js` - neue gemeinsame Zählung und Formulierung;
2. `json/translations.json` - deutsche und englische Texte;
3. `flashterm.css` - Darstellung der sichtbaren Zusammenfassung;
4. `flashterm.js` - Anbindung an die bestehenden Ergebnisansichten.

Auf ausdrücklichen Wunsch wurde die öffentlich sichtbare Entwicklungsagenda mitgeführt. Dafür ergänzt `demo.js` in beiden Oberflächensprachen den Eintrag „Ergänzt · Ergebnisübersicht“ beziehungsweise „Added · Result summary“. Die vorhandenen offenen Grenzen der Erkennung bleiben benannt. Damit umfasst die abgeschlossene Veröffentlichung **fünf Laufzeitdateien**; der Agenda-Eintrag wurde nach dem neuen Controller bereitgestellt. Der automatisierte Prüfnachweis von 19:08 Uhr dokumentiert den zuvor geprüften Funktionsstand ohne diese zusätzliche Textänderung; der spätere Browser- und Veröffentlichungsnachweis umfasst auch die Agenda.

Die fachlich entsprechende Änderung ist auch in der älteren Server-Grundlage in der Repository-Wurzel enthalten. Publication, Bilder, Bewertungsregeln, Datenzugriff und historische Release-Dateien bleiben gleich.

## Reale Browserprüfung und verbleibende Grenzen

Die Node-Prüfung ersetzt den DOM und reicht die Sanitizer-Ausgabe für den Controller-Test durch. Die interne Vorschau blieb für den bereitgestellten Browser unerreichbar. Für die reale Browserabnahme wurde deshalb über den bestehenden Hetzner-Zugang eine temporäre Kopie der Demo mit genau den fünf neuen Laufzeitdateien vorbereitet. Deren öffentliche Dateien wurden vor der Browserprüfung bytegenau gegen das Veröffentlichungspaket abgeglichen.

Bei **1348 CSS-Pixeln Breite** wurden Deutsch und Englisch sowie Inspector und Übersetzungshilfe erfolgreich geprüft. Der Text „Myzel Myzel Myzel. Fruchtkörper Fruchtkörper Fruchtkörper.“ ergab jeweils zwei Einträge und sechs Fundstellen. In der Prüfkopie wurden außerdem der deutsche Einzelfall „Fruchtkörper“ mit 1/1, ein Text ohne Treffer in beiden Sprachen und Modi mit 0/0 sowie das Leeren des Textes geprüft. Danach blieb keine alte Ergebnisübersicht stehen; die leere Eingabe und der deaktivierte Analyseknopf wurden angezeigt. Beide Agendaeinträge waren korrekt sichtbar. Der echte Browser-DOM bestätigte die Zusammenfassung nach DOMPurify sowie `role="status"`, `aria-live="polite"` und die getrennte sichtbare Kopie mit `aria-hidden="true"`.

Nach der Aktivierung wurden die öffentliche Live-Demo in beiden Sprachen und beiden Modi sowie die Agenda erneut erfolgreich geprüft. Die einzelnen Fälle und die Unterscheidung zwischen Prüfkopie und Live-Demo stehen im [Browserbeleg](verification/result-summary-browser-2026-11-26.json).

**Abweichung vom ursprünglichen Prüfplan:** Vor der Veröffentlichung war auch eine echte schmale Ansicht vorgesehen. Die verfügbare Browsersteuerung bot keine dokumentierte Änderung der Viewportbreite; die versuchten Zoomtasten änderten die gemessenen 1348 CSS-Pixel nicht. Eine Schmalprüfung wurde deshalb nicht erreicht und wird nicht als bestanden ausgewiesen. Die statische CSS-Prüfung fand keine neu eingeführte feste Mindestbreite oder Höhe; die Zusammenfassung erlaubt Umbruch mit `overflow-wrap: anywhere`. Das ersetzt keine Sichtprüfung bei 320/375 Pixeln. Die Veröffentlichung erfolgte mit dieser ausdrücklich offenen Prüfgrenze. Eine echte Screenreaderprüfung bleibt ebenfalls offen.

## Veröffentlichung und Rückweg

Der vor der Aktivierung erneuerte Abgleich um **22:06:45 Uhr** bestätigte, dass die vier bisherigen öffentlichen Dateien noch exakt den gesicherten Vorgängern entsprachen; das neue Hilfsmodul war noch nicht vorhanden. Bereitgestellt wurden zuerst das neue Modul, danach Übersetzungen und CSS, dann `flashterm.js` und zuletzt die Agenda in `demo.js`. Der unabhängige öffentliche Abgleich um **22:15:28 Uhr** bestätigte alle fünf Dateien mit **PASS**.

Die Vorgänger bleiben im historischen Release `releases/demo-2026-11-26/demo/` erhalten. Für eine gezielte Rücknahme werden die bisherigen vier Dateien wiederhergestellt; das anschließend nicht mehr importierte neue Hilfsmodul kann zunächst unbenutzt liegenbleiben.

Die temporäre Prüfkopie wurde nach der Abnahme in den bestehenden privaten Bereich `/private/demo-pruefung-20261126` verschoben. Ihre vorherige öffentliche Prüf-URL lieferte beim unabhängigen Abruf um **22:17:37 Uhr HTTP 404** ohne Demo-Markup. Der öffentliche Dateiabgleich, die unveränderten Archivprüfsummen und dieser Abschluss sind gemeinsam in [result-summary-postpublish-2026-11-26.json](verification/result-summary-postpublish-2026-11-26.json) dokumentiert. Es entstand kein zusätzlicher dauerhafter öffentlicher Entwicklungsstand.
