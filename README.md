# flashterm stage

flashterm stage ist die lesende Webanwendung für veröffentlichte Terminologie. Das Repository enthält die Browseroberfläche, den lokalen FileMaker-Referenzmodus, den eigenständigen Stage-Server, den Backstage-Publisher und die Windows-Betriebswerkzeuge.

## Einstieg

- Übertragung und Ablage: [Arbeitsumgebung, GitHub, Mac-Codeordner und Hetzner](docs/uebertragungswege.md)
- Aktuelle Weiterentwicklung: [Ergebnisübersicht mit Einträgen und Fundstellen](docs/result-summary-2026-11-26.md), [aktive Demo-Arbeitskopie](docs/demo-development.md)
- Praktische Exportprüfung, 27. November 2026: [Inspector und Übersetzungshilfe – tatsächliche Downloads in Excel, CSV und JSON](docs/inspector-export-2026-11-27.md)
- Öffentliche Demo, Stand 26. November 2026: [Entwicklungs- und Veröffentlichungsstand](docs/stage-status-2026-11-26.md), [vollständiger Release-Snapshot mit Prüfnachweisen](releases/demo-2026-11-26/README.md)
- Austausch der bestehenden Kunden-STAGE: [Ablauf und Rückweg](docs/ionos-customer-replacement-plan-2026-09-24.md), [Fragebogen und Erfassungsscript](docs/customer-installation-questionnaire.md)
- Bisheriger IONOS-Prüfstand und BACKSTAGE-Abhängigkeiten: [`docs/customer-installation-2026-10.md`](docs/customer-installation-2026-10.md)
- Für die Weiterarbeit auf einem anderen Rechner: [`docs/arbeitsuebergabe-laptop.md`](docs/arbeitsuebergabe-laptop.md)
- Lokale Entwicklungsumgebung: [`docs/development-environment.md`](docs/development-environment.md)
- Stage-Server und lokale Testveröffentlichung: [`docs/stage-server-development.md`](docs/stage-server-development.md)
- Architektur der veröffentlichten Daten: [`docs/stage-publication-architecture.md`](docs/stage-publication-architecture.md)
- Aktueller Produktstand und Prioritäten: [`docs/product-roadmap.md`](docs/product-roadmap.md)
- Bestehendes Verhalten und Smoke-Test-Matrix: [`docs/characterization-baseline.md`](docs/characterization-baseline.md)

## Häufige Befehle

```text
npm run dev
npm run stage
npm run publish:backstage -- --dry-run
npm test
```

Das Projekt verwendet Node.js 20 oder neuer, ES-Module und ausschließlich Node.js-Standardmodule. Für `nvm` ist die auf diesem Stand geprüfte Node-Hauptversion in `.nvmrc` hinterlegt; `nvm install && nvm use` richtet sie ein. Es gibt keinen Build-Schritt und derzeit keine zu installierenden npm-Abhängigkeiten.

`config.js`, `.stage-data`, lokale Umgebungsdateien und reale Zugangsdaten gehören nicht ins Repository.
