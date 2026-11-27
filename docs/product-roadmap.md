# Produkt-Roadmap: flashterm stage

Stand: 30. August 2026

Aktualisierung zur öffentlichen Demo vom 26. November 2026: Der aktuelle Funktions-, Prüf- und Veröffentlichungsstand steht in [stage-status-2026-11-26.md](stage-status-2026-11-26.md). Dort sind auch die zugehörigen Prüfgrenzen eingeordnet. Die folgende Grundplanung enthält ältere Server- und Pilotaufgaben; sie ist kein Nachweis des heutigen Demo-Stands.

Fortschreibung am 27. November: [Die Ergebnisübersicht und die Entwicklungsagenda wurden am Vorabend veröffentlicht](result-summary-2026-11-26.md). Die Desktop-Prüfung in beiden Oberflächensprachen und Arbeitsmodi ist abgeschlossen; eine schmale Ansicht und tatsächliche Screenreader-Ansagen bleiben ungeprüft. Bei der Wiederaufnahme um 00:03 Uhr MEZ wurden der GitHub-Abschlussstand `8cf457a849964c891868c1ce46bd4b248c4c9d53` und alle fünf veröffentlichten Laufzeitdateien erneut bestätigt.

Die ursprüngliche praktische Exportprüfung umfasst fünf gezielte Fälle und 15 tatsächliche Downloads: zwei Beispiele im deutschen Inspector, ein Beispiel im englischen Inspector sowie dasselbe Beispiel in der Übersetzungshilfe mit deutscher und englischer Oberfläche. Die drei ergänzenden Fälle mit vier Einträgen und fünf Fundstellen bestätigen alle drei Bewertungen und die englischen Zielbenennungen. Alle Dateien enthalten die erwarteten Daten; die Excel-Originale wurden unverändert importiert und gerendert. CSV und JSON der Übersetzungshilfe sind zwischen den beiden Oberflächensprachen jeweils bytegleich.

Der [erweiterte Exportprüfbericht](inspector-export-2026-11-27.md) dokumentiert die bestehenden Unterschiede bei Reihenfolge und CSV-/JSON-Aufbau sowie die ältere Excel-Beschriftung. Die Prüfung deckt die genannten Fälle mit den Inhaltssprachen de-DE/en-US ab. Weitere Sprachpaare und die Gegenrichtung, mobile Darstellung, Screenreader und weitere Sonderfälle bleiben offen; NOW-1 ist damit nicht vollständig abgeschlossen.

Anschließend wurde die Excel-Beschriftung im Quellstand `1996f57a25acca91f17e860192a5701156c5915b` an „Eintrag/Einträge“ und „entry/entries“ angeglichen und zu GitHub übertragen. Neun gezielte Prüfungen der tatsächlichen Excel-Funktion bestätigen Einzahl und Mehrzahl in Deutsch und Englisch; bei fester Vergleichszeit änderte sich ausschließlich Zelle B5. Die Summe der exportierten Zeilenzähler bleibt erhalten und kann bei Homonymen von den global eindeutigen UI-Positionen abweichen. Diese [technische Prüfung im Arbeitsspeicher](verification/excel-wording-2026-11-27.json) ergänzt den historischen Download-Audit.

Die Anpassung und die öffentliche Agenda wurden über den bestehenden Hetzner-WebFTP-Weg veröffentlicht; ausgetauscht wurden nur `flashterm.js` und `demo.js`. Beide Agenda-Fassungen zeigen den Stand vom 27. November. Zwei zusätzliche echte XLSX-Downloads bestätigen **1 Eintrag · 1 Fundstelle** im deutschen Inspector und **2 entries · 6 occurrences** in der englischen Übersetzungshilfe. Import, OOXML-Abgleich und gerenderte Darstellung bestanden bei unveränderten Originaldateien; natives Microsoft Excel wurde nicht getestet. Der [Live-Nachweis](verification/excel-wording-live-2026-11-27.json) bestätigt auch die vier öffentlichen Hash-Abgleiche der zwei aktiven Dateien und ihrer Rückfallkopien. Die 15 früheren Downloads bleiben unveränderte historische Belege.

## Zweck

Diese Roadmap übersetzt die Produktstrategie von flashterm stage in überprüfbare Arbeitspakete. Sie basiert auf dem aktuell vorhandenen Produkt und unterscheidet bewusst zwischen Produktfestigung, Quellenunabhängigkeit und späterer Verbreitung.

## Kurzbewertung des aktuellen Stands

flashterm stage besitzt einen belastbaren fachlichen Kern und drei unterscheidbare Nutzungssituationen. Der erste Windows-Pilot arbeitet vollständig über den getrennten Stage-Server: Backstage veröffentlicht versionierte Daten und Bilder, während der Browser nur die same-origin Stage-API kennt. Der direkte FileMaker-Browserpfad bleibt ausschließlich als lokaler Entwicklungs- und Referenzmodus erhalten.

### Bereits stark

- Wiki, Inspector und Translator bilden erkennbare fachliche Arbeitsabläufe.
- Preferred, Alternative und Rejected werden textlich und mit verständlichen Symbolen dargestellt.
- Language-, Term- und Concept-Daten werden im produktiven UI-Pfad bereits über ein Repository bezogen.
- Für Languages, Terms und Concepts existieren normalisierte interne Modelle und getestete Mapper.
- Die Concept-Darstellung ist vom FileMaker-Rohformat entkoppelt.
- Excel unterstützt die menschliche Auswertung; CSV und JSON unterstützen technische Weiterverarbeitung.
- Die Oberfläche besitzt eine konsistente, warme und zurückhaltende Gestaltung sowie Light und Dark Mode.
- Characterization Baseline, anonymisierte Fixtures und 135 automatisierte Tests sichern wichtige bestehende Verträge.
- Der lokale Development-Proxy ermöglicht realistische Browserprüfungen ohne Änderungen am FileMaker-Server.

### Noch nicht produktreif gelöst

- Der lokale FileMaker-Entwicklungsmodus benötigt weiterhin eine lokale, ignorierte Browserkonfiguration und verwaltet dort sein FileMaker-Token.
- FileMaker-Feldnamen und `fieldData` existieren noch in der klar abgegrenzten Adapter- und Normalisierungsschicht.
- Ein weiterer unabhängiger Importadapter neben FileMaker-Veröffentlichung und Published-Data-Repository fehlt noch.
- Browserabläufe werden praktisch, aber noch nicht vollständig automatisiert geprüft.
- Sitzungen, Speicher und Publisher sind bewusst noch nicht hochverfügbar oder mandantenfähig ausgelegt.
- Backup und Restore des Windows-Datenverzeichnisses müssen praktisch in einer getrennten Umgebung bestätigt werden.
- Einige historisch bekannte Randfälle sind bewusst noch offen.

## Gap-Analyse nach strategischem Ziel

| Strategisches Ziel | Heutiger Stand | Lücke | Priorität |
|---|---|---|---|
| Terminologie zugänglich machen | Verständlicher Einstieg, Suche, Suggestions und Wiki vorhanden | Zielgruppen und wichtigste Nutzungskontexte sind noch nicht ausdrücklich priorisiert | Hoch |
| Sichere Anwendung ermöglichen | Bewertungen, Sprachbezug und fehlende Übersetzungen sind überwiegend eindeutig | Links-Verfügbarkeit und gleichlautende Zweizeichen-Sprachcodes besitzen bekannte Altsemantik | Hoch |
| Reale Arbeitsabläufe unterstützen | Inspector, Translator sowie Excel-, CSV- und JSON-Export vorhanden | Vollständiger praktischer End-to-End-Test und Rückmeldung realer Anwenderinnen fehlen | Hoch |
| Datenquellen austauschbar machen | FileMaker- und Published-Data-Composition verwenden denselben UI-Vertrag | Automatischer Publisher und ein weiterer unabhängiger Importadapter fehlen | Hoch |
| Vertrauen und Datenschutz sichern | Der Windows-Pilot hält FileMaker-Credentials und Tokens vollständig aus dem Browser heraus | Restore-Test, breitere Rollenabnahme und Betriebsfreigabe stehen noch aus | Hoch |
| Einfach weiterentwickelbar bleiben | Kleine ES-Module, native Tests, kein Build-Zwang | Hauptdatei bleibt groß; Browserorchestrierung ist nur teilweise isoliert testbar | Mittel |
| Wertiges Produkterlebnis | Einheitliche Gestaltung, responsive Grundlagen, klare Submarke | Systematische Prüfung von Dark Mode, schmalen Ansichten und langen Inhalten ist noch offen | Mittel |

## Roadmap

## Jetzt: Stage Pilot festigen

Ziel: Der bestehende Funktionsumfang ist praktisch verlässlich und kann mit ausgewählten Nutzerinnen erprobt werden.

### NOW-1: Vollständiger Browser-Smoke-Test

Umfang:

- Start und Login,
- Suche und Wiki,
- Inspector mit den hinterlegten Mustertexten,
- Translator einschließlich Zielsprachwechsel,
- Excel-, CSV- und JSON-Export,
- Light und Dark Mode,
- breite und schmale Bildschirmansicht,
- leere Ergebnisse und nicht verfügbare Sprachinhalte.

Abnahmekriterium:

- Alle zentralen Abläufe sind anhand der Characterization-IDs geprüft.
- Beobachtungen werden nach Blocker, fachlichem Fehler und UX-Verbesserung getrennt.
- Fehlerbehebungen erfolgen jeweils in kleinen eigenen Commits.

### NOW-2: Marktlücke und primäre Nutzungssituation validieren

Festgelegt ist:

- Primäre Zielgruppe sind Mitarbeitende in Marketing, Dokumentation, Zulassung, Übersetzung und vergleichbaren inhaltserstellenden oder -prüfenden Bereichen.
- Sie wenden Terminologie an, ohne selbst die Terminologiedatenbank verwalten zu müssen.
- Der gemeinsame Kernbedarf ist die schnelle Prüfung von Begriffen und Texten vor Veröffentlichung, Freigabe oder Übersetzung.
- Der Inspector ist deshalb ein Kandidat für den wichtigsten regelmäßigen Einstieg; Wiki und Translator ergänzen den Ablauf.
- flashterm stage wird zunächst bewusst als eigenständige Webanwendung geöffnet.
- Einbettungen in vorhandene Arbeitswerkzeuge sind eine spätere Ausbaustufe und keine Voraussetzung für den Pilot.

Mit realen Nutzerinnen und Nutzern zu validieren:

- Beginnt die häufigste Aufgabe mit einem einzelnen Begriff oder mit einem vorhandenen Text?
- Welche Informationen benötigen gelegentliche Nutzerinnen unmittelbar, welche erst bei einer Vertiefung?
- Unterscheiden sich Zulassung, Dokumentation, Marketing und Übersetzung so stark, dass angepasste Einstiege erforderlich werden?
- Welches wichtige Problem bleibt trotz vorhandener Terminologieportale, Textprüfungen und Integrationen ungelöst?
- Liegt der stärkste Mehrwert bei Zugang, Erklärbarkeit, Textprüfung, Nachweis oder quellenübergreifender Nutzung?

Abnahmekriterium:

- Die gemeinsame Kernaufgabe ist mit Vertreterinnen mehrerer Bereiche praktisch geprüft.
- Die Markthypothese aus `docs/market-hypothesis.md` wurde anhand konkreter vergangener Arbeitsabläufe geprüft.
- Inspector als möglicher Haupteinstieg ist bestätigt oder anhand konkreter Beobachtungen verworfen.
- Bereichsspezifische Anforderungen werden vom gemeinsamen Produktkern getrennt dokumentiert.

### NOW-3: Bekannte fachliche Randfälle einzeln entscheiden

Kandidaten:

- historische Links-Verfügbarkeit im Wiki,
- Sprachumschaltung bei Locales mit identischem Zweizeichenpräfix,
- sichtbarer Zustand bei fehlgeschlagenem Login,
- Verhalten bei ungültigen Source- und Target-Codes,
- Suchfeldinhalt nach Auswahl einer Suggestion.

Abnahmekriterium:

- Für jeden Fall wird zuerst das Ist-Verhalten bestätigt.
- Gewünschte Änderungen werden als bewusste Bugfixes mit Tests und Baseline-Anpassung umgesetzt.
- Kein Arbeitspaket verbindet mehrere unabhängige Verhaltensänderungen.

### NOW-4: Produktbezeichnung vereinheitlichen

Umfang:

- Manual und weitere nutzernahe Texte auf **flashterm stage** prüfen,
- Leitsatz und Bühnenmetapher dort einsetzen, wo sie Orientierung schaffen,
- technische Bezeichnungen gegenüber Nutzenden vermeiden.

Abnahmekriterium:

- Produktname und Nutzenversprechen sind in Oberfläche und Dokumentation konsistent.

## Im ersten Windows-Pilot umgesetzt: Veröffentlichungsbasierte Stage-Grenze

Ziel: flashterm backstage veröffentlicht freigegebene, versionierte Terminologie an einen getrennt betreibbaren Stage-Server. Der Browser arbeitet ausschließlich mit dessen stabiler API und kennt weder FileMaker-Zugangsdaten noch FileMaker-Session-Tokens.

Die beschlossene Systemgrenze und die schrittweise Migration sind in [`stage-publication-architecture.md`](stage-publication-architecture.md) festgehalten.

### NEXT-1: Fachlichen API-Vertrag spezifizieren — umgesetzt

Minimaler Lesevertrag:

- Sprachen abrufen,
- Termini je Sprache abrufen,
- Concept mit mehrsprachigen Inhalten abrufen,
- quellenneutrale Fehlerantworten liefern.

Zu definieren:

- Request- und Response-Modelle,
- Pflicht- und optionale Felder,
- Semantik für leere Daten und nicht vorhandene Concepts,
- Fehlercodes und Wiederholbarkeit,
- Versionierung,
- Caching-Verantwortung,
- Authentifizierung der stage-Anwendung gegenüber dem Gateway.

Abnahmekriterium:

- Der Vertrag enthält keine Begriffe wie `fieldData`, FileMaker-Layout, `_find` oder FileMaker-Token.
- Vorhandene Domain-Fixtures lassen sich als Vertragsbeispiele verwenden.

### NEXT-2: Stage-Server und Veröffentlichungsspeicher einführen — umgesetzt

Aufgabe:

- Statische Anwendung und `/api/...` same-origin bereitstellen,
- mehrere Termbasen und unveränderliche Veröffentlichungsrevisionen verwalten,
- eine neue Revision erst nach vollständiger Validierung atomar aktivieren,
- ausschließlich normalisierte Daten an den Browser liefern,
- sensible Payloads und Tokens nicht protokollieren.

Abnahmekriterium:

- Im ausgelieferten Browser-`config.js` befinden sich keine Zugangsdaten.
- Im Browser-Storage befinden sich keine FileMaker-Tokens.
- Der Browser importiert keine FileMaker-API-Funktionen mehr.
- Lokale Entwicklung und spätere Produktion verwenden denselben fachlichen API-Pfad.

Stand: Der Windows-Pilot liefert die bestehende Oberfläche same-origin mit einer öffentlichen Published-Data-Konfiguration aus. Mehrere aktive Termbasen lassen sich sichtbar auswählen und über einen URL-Parameter eindeutig verlinken. Der separate FileMaker-Entwicklungsserver bleibt als Referenz- und Rückfallpfad erhalten.

### NEXT-3: FileMaker-Veröffentlichung als Referenzadapter kapseln — umgesetzt

Aufgabe:

- bestehende Layouts und Queries im Veröffentlichungsprozess binden,
- vorhandene Mapper weiterverwenden beziehungsweise sauber der Adaptergrenze zuordnen,
- Contract-Tests für Publication, Language, Term und Concept ergänzen,
- Login, Sessionerneuerung, Veröffentlichung und Fehlerabbildung testen.

Abnahmekriterium:

- FileMaker-spezifische Begriffe existieren nur im Backstage-Adapter und seiner Konfiguration.
- flashterm stage bleibt mit dem letzten aktiven Stand ohne erreichbaren FileMaker-Server vollständig lesbar.

### NEXT-4: Betrieb dokumentieren — für den ersten Pilot umgesetzt

Zu dokumentieren:

- benötigte Umgebungsvariablen,
- lokale Entwicklung,
- produktiver Reverse Proxy beziehungsweise Hostingpfad,
- TLS- und CORS-Anforderungen,
- Secret-Verwaltung,
- Healthcheck und sichere Diagnose.

Zwischenstand: Der erste Windows-Pilot läuft unter IIS mit eigenem Node-Dienst, Auth0-OIDC, rollenbasierter Termbase-Freigabe, unveränderlicher Publication- und Asset-Ablage sowie automatisierter Zertifikatserneuerung. Installation, Code- und Daten-Rollback sowie der reale Backstage-Publish wurden praktisch geprüft. Offen bleiben insbesondere ein dokumentierter Restore-Test und die betriebliche Aufnahme weiterer Pilotpersonen.

### NEXT-5: Einfaches Intranetprofil vorbereiten — Installer-Kandidat umgesetzt

Internet und Intranet verwenden dieselbe Release-Version, aber getrennte Dienste, Ports, Einstellungen, Daten, IIS-Sites und Veröffentlichungstoken. Das erste Intranetprofil verwendet `trusted-intranet`: Innerhalb der bestätigten privaten Netzgrenze ist keine Personenanmeldung erforderlich und jeder erreichbare Client kann alle veröffentlichten Bestände lesen. OIDC bleibt als Alternative für personenbezogene oder gruppenabhängige Zugriffe erhalten; Windows-Single-Sign-on ist bewusst zurückgestellt.

Die Entscheidung und Abnahmegrenze stehen in [`internet-intranet-profiles.md`](internet-intranet-profiles.md). Der Kundeninstaller erzeugt ein manifestiertes Paket mit privater Node.js-Laufzeit, führt standardmäßig nur einen Preflight aus und installiert erst mit ausdrücklichem Apply. Da beim Kunden immer FileMaker Server auf demselben Rechner vorhanden ist, bleiben dessen interne Node.js-Laufzeit, `FMWebSite` und Bindings nachweislich unberührt. Eine unabhängige praktische Windows-Abnahme steht noch aus.

## Später: Quellenunabhängigkeit beweisen und Reichweite erhöhen

### LATER-1: Zweite Terminologiequelle anbinden

Nicht sofort mehrere Integrationen beginnen. Zunächst genau eine zweite realistische Quelle oder einen Austauschstandard auswählen. Mögliche Kandidaten werden erst anhand konkreter Nutzeranforderungen bewertet.

Als konkrete Explorationsidee ist ein lokaler TBX-Viewer dokumentiert. Er könnte TBX-Dateien ohne automatische Serverübertragung über die bestehende Oberfläche nutzbar machen und später eine kontrollierte Grundlage für AI-gestützte Erklärungen, Textprüfung und Qualitätsanalyse bilden. Das Konzept, seine Leitplanken und offenen Validierungsfragen stehen in [`docs/tbx-viewer-ai-concept.md`](tbx-viewer-ai-concept.md).

Abnahmekriterium:

- Dieselbe stage-Oberfläche läuft ohne Sonderlogik gegen zwei unterschiedliche Quellen.
- Erforderliche Vertragserweiterungen bleiben fachlich und quellenneutral.

### LATER-2: Terminologie näher an Arbeitswerkzeuge bringen

Mögliche Produktpfade:

- dauerhaft teilbare Concept-Links,
- gezieltes Kopieren von Vorzugsbenennungen mit Sprachangabe,
- Aufruf aus Redaktions- oder Übersetzungswerkzeugen,
- Einbettung einzelner stage-Funktionen,
- standardisierte Prüf- und Exportabläufe.

Diese Funktionen werden erst priorisiert, wenn primäre Zielgruppe und Arbeitsumgebung bestätigt sind.

Voraussetzung ist außerdem, dass sich flashterm stage zuvor als eigenständiger Baustein bewährt und alle Integrationen denselben stabilen API-Vertrag verwenden können.

### LATER-3: Nutzungsqualität messbar machen

Mögliche, datenschutzfreundliche Produktkennzahlen:

- erfolgreiche Suchvorgänge gegenüber Suchen ohne Treffer,
- Nutzung der drei Modi,
- häufig benötigte Sprachpaare,
- Anzahl erkannter problematischer Benennungen,
- Nutzung von Exporten,
- Rückmeldungen zu fehlenden oder unklaren Daten.

Eine Messung wird nur mit klarer Zweckbindung, sparsamen Daten und transparenter Dokumentation eingeführt.

## Neue Anregungen aus der Anwendungspraxis

Die folgenden Wünsche aus Dresden werden zunächst als fachlicher Backlog aufgenommen. Reihenfolge und Umsetzung werden nach einer kurzen Analyse des vorhandenen Datenmodells, der Zielgruppenrelevanz und des Aufwands entschieden.

### BACKLOG-1: Sprachumschaltung in der Oberfläche

Wunsch:

- Sprachen, insbesondere im Inspector, über sichtbare Bedienelemente wie DE-/EN-Schaltflächen wechseln,
- für den normalen Sprachwechsel keine manuelle Änderung der Browseradresse voraussetzen,
- einen per URL geteilten Sprachzustand weiterhin eindeutig und reproduzierbar halten.

Vor einer Umsetzung zu klären:

- ob Ausgangs- und Zielsprache je Modus getrennt oder gemeinsam gesteuert werden,
- wie viele Sprachen bei wachsendem Sprachbestand gleichzeitig sinnvoll sichtbar sind,
- wie Sprachname, Sprachcode und aktiver Zustand barrierearm dargestellt werden.

### BACKLOG-2: Geltungsbereich und Perspektive sichtbar machen

Wunsch:

- die vorhandenen Kategorisierungen **Geltungsbereich** und **Perspektive** in stage anzeigen,
- ihre Zuordnung zu Concept beziehungsweise Benennung fachlich eindeutig darstellen,
- fehlende Werte nicht mit einem tatsächlich gesetzten Wert verwechseln.

Vor einer Umsetzung zu klären:

- ob beide Merkmale bereits vollständig in den veröffentlichten Daten und im quellenneutralen Modell vorhanden sind,
- in welchen Ansichten die Angaben unmittelbar benötigt werden,
- ob Mehrfachwerte, Hierarchien oder sprachabhängige Bezeichnungen vorkommen.

### BACKLOG-3: Filterbare Liste der Vorzugsbenennungen

Anwendungsfall:

> Eine Softwareentwicklerin oder ein Softwareentwickler möchte Oberflächentexte erstellen, kennt die gesuchte Vorzugsbenennung aber noch nicht und möchte deshalb relevante Benennungen durchsehen.

Wunsch:

- Vorzugsbenennungen einer ausgewählten Sprache als durchsuch- oder durchblätterbare Liste anzeigen,
- die Liste mindestens nach **Geltungsbereich** und **Perspektive** filtern,
- beispielsweise die Kombination **PVD-System** und **GUI** auswählen und fachlich nicht relevante Bereiche wie **Glovebox** ausblenden,
- von einem Listeneintrag direkt zum zugehörigen Concept gelangen.

Abhängigkeiten:

- setzt eine verlässliche Veröffentlichung und fachliche Modellierung von Geltungsbereich und Perspektive voraus,
- benötigt eine Entscheidung zu Mehrfachzuordnungen, Sortierung, leeren Filtern und großen Ergebnismengen,
- soll vorhandene Suche und Exporte ergänzen und nicht mit abweichender Filtersemantik duplizieren.

### BACKLOG-4: Übersetzungen gesammelt importieren

Ausgangslage:

- tschechische Übersetzungen der Vorzugsbenennungen sind in Arbeit,
- weitere Sprachen sollen gegebenenfalls vor einem gemeinsamen Import ergänzt werden,
- die Fachanwenderinnen und Fachanwender können den Import derzeit nicht selbst ausführen.

Zu prüfen und anzubieten:

- ein dokumentiertes Austauschformat mit stabiler Concept- oder Datensatz-ID, Sprachcode, Benennung und den erforderlichen Statusangaben,
- ein kontrollierter Sammelimport in flashterm backstage beziehungsweise die führende Terminologiequelle,
- Vorabprüfung auf unbekannte IDs, Dubletten, fehlende Pflichtwerte, ungültige Sprachcodes und unbeabsichtigtes Überschreiben vorhandener Benennungen,
- Prüfbericht beziehungsweise Vorschau vor der Übernahme sowie Stichproben und Rückrollmöglichkeit danach,
- perspektivisch ein wiederverwendbarer Importablauf, falls solche Lieferungen regelmäßig vorkommen.

Für eine belastbare Aufwand- und Kostenschätzung werden zunächst eine anonymisierte Beispieldatei, das gewünschte Zielformat, die Anzahl der Sprachen und Datensätze sowie die Regeln für Status, Dubletten und bestehende Übersetzungen benötigt. Danach lassen sich einmalige Datenbereinigung, Importentwicklung beziehungsweise -konfiguration und fachliche Nachkontrolle getrennt schätzen. Ein gemeinsamer Import mehrerer vorbereiteter Sprachen kann sinnvoll sein, sofern alle Lieferungen dasselbe geprüfte Format und dieselben stabilen IDs verwenden.

## Empfohlene unmittelbare Reihenfolge

1. Den begonnenen praktischen Smoke-Test mit Inspector, Translator, Export und responsiver Darstellung abschließen.
2. Das einfache Intranetprofil mit internem Hostnamen, bestätigter Netzgrenze und `trusted-intranet` praktisch abnehmen.
3. Die generierten Instanzdateien zunächst in einer getrennten internen Testinstallation abnehmen.
4. Gemeinsam primäre Zielgruppe und wichtigsten Arbeitsablauf festlegen.
5. Nur die dabei gefundenen Pilot-Blocker einzeln beheben.

## Strategischer Prüfstein

Vor jedem größeren Arbeitspaket wird gefragt:

> Bringt diese Änderung Terminologie für mehr Menschen verständlich, sicher und unabhängig vom Quellsystem dorthin, wo sie gebraucht wird?

Wenn die Antwort nicht klar positiv ist, wird das Arbeitspaket zurückgestellt oder enger zugeschnitten.
