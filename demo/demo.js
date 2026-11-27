import { config } from './demo-settings.js';
import { localizeImageCaption } from './src/app/image-caption.js';
import { labelSourceLinks } from './demo-source-labels.js';

const url = new URL(location.href);
const ui = url.searchParams.get('ui') === 'en' ? 'en' : 'de';
// Pin the interface even when the browser's preferred language differs.
if (!url.searchParams.has('ui')) {
    url.searchParams.set('ui', ui);
    history.replaceState(null, '', url);
}
document.documentElement.lang = ui;
const text = ui === 'de' ? {
    home: 'Zur Homepage', title: 'Live-Demo', select: 'Oberfläche', content: 'Inhaltssprachen',
    notice: 'Demo-Bestand · 7 Inhaltssprachen · Stand',
    footer: 'Demo von flashterm stage · Inhalte werden regelmäßig geprüft und erweitert.'
} : {
    home: 'Back to website', title: 'Live demo', select: 'Interface', content: 'Content languages',
    notice: 'Demo termbase · 7 content languages · Published',
    footer: 'flashterm stage demo · Content is reviewed and expanded regularly.'
};
document.getElementById('demo-home').textContent = text.home;
document.getElementById('demo-home').href = `/${ui}/`;
const presentationLink = document.getElementById('demo-presentation');
presentationLink.textContent = ui === 'de' ? 'Präsentation vereinbaren' : 'Book a presentation';
presentationLink.href = ui === 'de' ? '/de/kontaktformular.html?anfrage=demo' : '/en/contact-form.html?request=demo';
document.getElementById('demo-title').textContent = text.title;
document.getElementById('demo-ui-label').textContent = text.select;
document.getElementById('demo-content-label').textContent = text.content;
const selector = document.getElementById('demo-ui');
selector.value = ui;
selector.addEventListener('change', () => {
    const next = new URL(location.href);
    next.searchParams.set('ui', selector.value);
    location.assign(next);
});
document.getElementById('demo-notice').textContent = `${text.notice} ${new Intl.DateTimeFormat(
    ui === 'de' ? 'de-DE' : 'en-GB', { dateStyle: 'medium', timeZone: 'Europe/Berlin' }
).format(new Date(config.publishedAt))}`;
document.getElementById('demo-footer').textContent = text.footer;
// Older cached pages may not yet contain the optional development section.
const developmentChanges = document.getElementById('demo-development-changes');
if (developmentChanges) {
    const developmentText = ui === 'de' ? {
        heading: 'flashterm gemeinsam weiterentwickeln',
        intro: 'Fachliche Rückmeldungen helfen uns, Funktionen zu prüfen und zu verbessern. Was hilft Ihnen beim Ausprobieren – und was fehlt?',
        link: 'Beobachtung oder Idee mitteilen',
        href: 'https://www.flashterm.eu/de/kontaktformular.html',
        summary: 'Was sich durch Rückmeldungen verändert',
        date: 'Funktionsstand: 27.11.2026',
        hint: 'Wenn möglich, nennen Sie die Funktion, die gewählten Sprachen und ein kurzes Beispiel. Auch ein einzelner Hinweis ist willkommen.',
        changes: [
            ['Verbessert · Excel-Beschriftung', 'Auch in Excel heißt es jetzt „1 Eintrag · 1 Fundstelle“ beziehungsweise „2 Einträge · 6 Fundstellen“. Die Beschriftung ist auf Deutsch und Englisch einheitlich mit der Oberfläche.'],
            ['Ergänzt · Ergebnisübersicht', 'Inspector und Übersetzungshilfe unterscheiden jetzt Einträge und Fundstellen, etwa „2 Einträge · 6 Fundstellen“. Beziehen sich mehrere Einträge auf dieselbe Textstelle, wird sie in der Gesamtzahl nur einmal gezählt und ein erklärender Hinweis angezeigt.'],
            ['Ergänzt · Wortformen', 'Ausgewählte deutsche Plural- und Genitivformen werden erkannt, etwa „Kräuterseitlinge“ und „Königsausternpilzes“. In den Fundstellen bleibt die ursprüngliche Schreibweise sichtbar.'],
            ['Verbessert · Suche und Ansichten', 'Genaue Treffer und Treffer am Anfang einer Benennung werden in der Suche bevorzugt. Zusammengehörige Treffer bleiben beieinander. Ein verzögert geladener Begriff überschreibt keinen späteren Moduswechsel.'],
            ['Klargestellt · Übersetzungshilfe', 'Die Übersetzungshilfe zeigt zu erkannten Fachbenennungen die bevorzugten Benennungen der Zielsprache. Sie übersetzt keine vollständigen Texte.'],
            ['Geprüft · Groß- und Kleinschreibung', 'Die Erkennung berücksichtigt bereits unterschiedliche Groß- und Kleinschreibung. Voraussetzung sind die passenden Inhaltssprachen.'],
            ['Weiter offen · Grenzen der Erkennung', 'Die Wortformerkennung ist auf ausgewählte deutsche Substantivformen begrenzt. Andere Wortformen, veränderte Adjektive und sprachliche Mehrdeutigkeiten sind damit nicht allgemein gelöst.']
        ]
    } : {
        heading: 'Help shape flashterm',
        intro: 'Feedback from practical use helps us check and improve functions. What helps you when trying the demo, and what is missing?',
        link: 'Share an observation or idea',
        href: 'https://www.flashterm.eu/en/contact-form.html',
        summary: 'What is changing through feedback',
        date: 'Function update: 27 November 2026',
        hint: 'If possible, mention the function, the selected languages and a short example. A single observation is welcome too.',
        changes: [
            ['Improved · Excel wording', 'Excel reports now use “1 entry · 1 occurrence” and “2 entries · 6 occurrences”, matching the interface wording in both German and English.'],
            ['Added · Result summary', 'Inspector and Translation aid now distinguish between result entries and occurrences, for example “2 entries · 6 occurrences”. If several entries refer to the same text position, the overall occurrence count includes that position once and an explanatory note is shown.'],
            ['Added · Word forms', 'Selected German plural and genitive forms are recognised, such as “Kräuterseitlinge” and “Königsausternpilzes”. Occurrence excerpts preserve the original spelling.'],
            ['Improved · Search and views', 'Exact matches and matches at the beginning of a designation take priority in search. Related matches stay together. A delayed term detail response no longer overrides a later mode change.'],
            ['Clarified · Translation aid', 'The translation aid shows preferred target-language terms for the technical terms it detects. It does not translate complete texts.'],
            ['Checked · Capitalisation', 'Matching already handles differences in capitalisation. The appropriate content languages need to be selected.'],
            ['Still open · Recognition limits', 'Word-form recognition is limited to selected German noun forms. Other word forms, changed adjectives and linguistic ambiguity are not generally resolved.']
        ]
    };
    for (const [id, key] of [
        ['demo-development-heading', 'heading'], ['demo-development-intro', 'intro'],
        ['demo-feedback-link', 'link'], ['demo-development-summary', 'summary'],
        ['demo-development-date', 'date'], ['demo-feedback-hint', 'hint']
    ]) document.getElementById(id).textContent = developmentText[key];
    document.getElementById('demo-feedback-link').href = developmentText.href;
    for (const [heading, description] of developmentText.changes) {
        const group = document.createElement('div');
        const title = document.createElement('dt');
        const detail = document.createElement('dd');
        title.textContent = heading;
        detail.textContent = description;
        group.append(title, detail);
        developmentChanges.appendChild(group);
    }
}
const privacyLink = document.getElementById('demo-privacy');
privacyLink.textContent = ui === 'de' ? 'Datenschutz' : 'Privacy';
privacyLink.href = ui === 'de' ? '/de/datenschutz.html' : '/en/privacy.html';

// The inherited section title is static; keep its language buttons intact.
const synonymsHeading = document.querySelector('#synonyms-section .section-header');
const synonymsLabel = [...(synonymsHeading?.childNodes || [])].find(
    node => node.nodeType === Node.TEXT_NODE && node.textContent.trim()
);
if (synonymsLabel) synonymsLabel.textContent = ui === 'de' ? 'Synonyme ' : 'Synonyms ';

const sourceContainers = [...document.querySelectorAll([
    '#definition-container', '#definition-container-target', '#context-container', '#context-container-target',
    '#info-container', '#info-container-target', '#infobox-container', '#infobox-container-target',
    '#links-container', '#links-container-target'
].join(','))];
let sourceLabelsQueued = false;
function queueSourceLabels() {
    if (sourceLabelsQueued) return;
    sourceLabelsQueued = true;
    requestAnimationFrame(() => {
        sourceLabelsQueued = false;
        const languages = selectedDemoLanguages();
        for (const container of sourceContainers) {
            labelSourceLinks(container, container.id.endsWith('-target') ? languages.target : languages.source);
        }
    });
}
const sourceLabelsObserver = new MutationObserver(queueSourceLabels);
for (const container of sourceContainers) sourceLabelsObserver.observe(container, { childList: true, characterData: true, subtree: true });
sourceLabelsObserver.observe(document.getElementById('demo-language-pair'), { childList: true, subtree: true, attributes: true });
queueSourceLabels();

// Enhance light-mode articles after the app renders either content language.
// The CSS flag also keeps forced-theme previews aligned with the real styling.
// In dark mode the original table DOM and scrolling behaviour are restored.
const articleContainers = [...document.querySelectorAll('#infobox-container, #infobox-container-target')];
const articleTableText = ui === 'de'
    ? { hint: '↔ Tabelle seitlich scrollen', label: 'Artikeltabelle' }
    : { hint: '↔ Scroll table horizontally', label: 'Article table' };
let articleTableId = 0;
let articleRefreshQueued = false;
function queueArticleTables() {
    if (articleRefreshQueued) return;
    articleRefreshQueued = true;
    requestAnimationFrame(() => {
        articleRefreshQueued = false;
        refreshArticleTables();
    });
}
const articleResizeObserver = new ResizeObserver(queueArticleTables);
const articleScrollRegions = new Set();
function refreshArticleTables() {
    const light = getComputedStyle(document.documentElement)
        .getPropertyValue('--demo-light-article-layout').trim() === '1';
    for (const region of articleScrollRegions) {
        if (!region.isConnected) {
            articleResizeObserver.unobserve(region);
            articleScrollRegions.delete(region);
        }
    }
    for (const container of articleContainers) {
        if (!light) {
            for (const group of container.querySelectorAll('.demo-article-table')) {
                const region = group.querySelector('.demo-article-table-scroll');
                articleResizeObserver.unobserve(region);
                articleScrollRegions.delete(region);
                group.replaceWith(...region.childNodes);
            }
            continue;
        }
        for (const table of container.querySelectorAll('table')) {
            if (table.parentElement.classList.contains('demo-article-table-scroll')) continue;
            const group = document.createElement('div');
            group.className = 'demo-article-table';
            const hint = document.createElement('p');
            hint.className = 'demo-article-table-hint';
            hint.id = `demo-article-table-hint-${++articleTableId}`;
            hint.textContent = articleTableText.hint;
            hint.hidden = true;
            const region = document.createElement('div');
            region.className = 'demo-article-table-scroll';
            table.before(group);
            group.append(hint, region);
            region.append(table);
            articleScrollRegions.add(region);
            articleResizeObserver.observe(region);
        }
        for (const region of container.querySelectorAll('.demo-article-table-scroll')) {
            const hint = region.previousElementSibling;
            const overflowing = region.clientWidth > 0 && region.scrollWidth > region.clientWidth + 1;
            hint.hidden = !overflowing;
            if (overflowing) {
                region.tabIndex = 0;
                region.setAttribute('role', 'region');
                region.setAttribute('aria-label', articleTableText.label);
                region.setAttribute('aria-describedby', hint.id);
            } else {
                for (const attribute of ['tabindex', 'role', 'aria-label', 'aria-describedby']) region.removeAttribute(attribute);
            }
        }
    }
}
const articleMutationObserver = new MutationObserver(queueArticleTables);
for (const container of articleContainers) {
    articleMutationObserver.observe(container, { childList: true, subtree: true });
    articleResizeObserver.observe(container);
}
window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', queueArticleTables);
queueArticleTables();

const aiText = ui === 'de' ? {
    kicker: 'Optionale Erweiterung', heading: 'AI persönlich kennenlernen',
    description: 'AI ist eine optionale Erweiterung von flashterm stage. Gerne besprechen wir in einer persönlichen Präsentation, wie AI Ihre Terminologiearbeit unterstützen kann.',
    availability: 'In dieser öffentlichen Demo sind die AI-Funktionen nicht aktiviert.',
    presentation: 'Präsentation anfragen', close: 'Zurück zur Demo',
    href: '/de/kontaktformular.html?anfrage=demo'
} : {
    kicker: 'Optional extension', heading: 'Discover AI in a personal presentation',
    description: 'AI is an optional extension to flashterm stage. In a personal presentation, we can discuss how AI could support your terminology work.',
    availability: 'AI features are not enabled in this public demo.',
    presentation: 'Request a presentation', close: 'Back to demo',
    href: '/en/contact-form.html?request=demo'
};
for (const [id, key] of [['demo-ai-kicker', 'kicker'],
    ['demo-ai-heading', 'heading'], ['demo-ai-description', 'description'],
    ['demo-ai-availability', 'availability'], ['demo-ai-presentation', 'presentation'],
    ['demo-ai-close', 'close']]) document.getElementById(id).textContent = aiText[key];
document.getElementById('demo-ai-presentation').href = aiText.href;
const aiDialog = document.getElementById('demo-ai-dialog');
document.getElementById('demo-assistant-label').textContent = ui === 'de' ? 'Assistent' : 'Assistant';
// This entry is only a presentation invitation. It calls no AI service and
// preserves the active working mode, selected languages and entered text.
document.getElementById('demo-ai').addEventListener('click', () => aiDialog.showModal());
document.getElementById('demo-ai-close').addEventListener('click', () => aiDialog.close());

const modeNavigation = document.getElementById('demo-mode-nav');
modeNavigation?.setAttribute('aria-label', ui === 'de' ? 'Moduswahl' : 'Mode selection');
// Only the mode row remains sticky. Its measured height keeps scroll targets
// clear of the navigation, including at small widths and enlarged text sizes.
const header = document.querySelector('header');
const measureNavigation = () => {
    document.documentElement.style.setProperty('--demo-header-height', `${header.offsetHeight}px`);
    document.documentElement.style.setProperty('--demo-nav-height', `${modeNavigation?.offsetHeight || 50}px`);
};
const navigationResizeObserver = new ResizeObserver(measureNavigation);
navigationResizeObserver.observe(header);
if (modeNavigation) navigationResizeObserver.observe(modeNavigation);
measureNavigation();
document.getElementById('wiki').addEventListener('click', event => {
    // Run after the app's mode handler has restored the Wiki content. Keep
    // pointer/touch activation from opening the mobile keyboard automatically.
    requestAnimationFrame(() => {
        if (!document.getElementById('wiki').classList.contains('active')) return;
        if (event.detail === 0) document.getElementById('search-field').focus({ preventScroll: true });
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
    });
});

// Both appearances share this entry and the same published example content.
const discoveryText = ui === 'de' ? {
    kicker: 'Wissen in Verbindung', heading: 'to be on\ngood terms',
    intro: 'Klare Begriffe verbinden Menschen und Wissen. Entdecken Sie Benennungen, Definitionen und weiterführende Artikel, die Zusammenhänge verständlich machen.',
    examples: 'Beispiele entdecken', choose: 'Wählen Sie einen Begriff aus und erkunden Sie die Inhalte.',
    search: 'Oder oben einen eigenen Begriff suchen.',
    groups: {
        term: { heading: 'Begriffe verstehen', description: 'Benennungen und Definitionen klären, was ein Begriff bedeutet.', topic: 'Benennungen & Definition' },
        article: { heading: 'Wissen vertiefen', description: 'Weiterführende Artikel ergänzen die Definition um Hintergründe, Anwendungen und Zusammenhänge.', topic: 'Definition & Artikel' }
    },
    modes: ['Nachschlagen', 'Texte prüfen', 'Sprachen verbinden', 'AI Unterstützung'],
    open: 'Begriff öffnen', back: 'Zur Beispielauswahl', image: 'Illustration eines Kräuterseitlings'
} : {
    kicker: 'Connected knowledge', heading: 'to be on\ngood terms',
    intro: 'Clear terminology connects people and knowledge. Explore terms, definitions and in-depth articles that bring the bigger picture into focus.',
    examples: 'Explore examples', choose: 'Choose a term and explore its content.',
    search: 'Or search for a term of your own above.',
    groups: {
        term: { heading: 'Understand terms', description: 'Designations and definitions clarify what a concept means.', topic: 'Designations & definition' },
        article: { heading: 'Deepen your knowledge', description: 'In-depth articles go beyond the definition to explore background, applications and connections.', topic: 'Definition & article' }
    },
    modes: ['Explore terms', 'Check texts', 'Connect languages', 'AI assistance'],
    open: 'Open term', back: 'Back to examples', image: 'Illustration of a king oyster mushroom'
};
const examplesData = JSON.parse(document.getElementById('demo-examples-data')?.textContent || '[]');
function discoveryElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    if (text) element.textContent = text;
    return element;
}
const discovery = discoveryElement('section', 'demo-discovery');
const discoveryHero = discoveryElement('div', 'demo-discovery-hero');
const discoveryCopy = discoveryElement('div', 'demo-discovery-copy');
discoveryCopy.append(discoveryElement('p', 'demo-discovery-kicker', discoveryText.kicker),
    discoveryElement('h1', 'demo-discovery-heading', discoveryText.heading),
    discoveryElement('p', 'demo-discovery-intro', discoveryText.intro));
discoveryHero.append(discoveryCopy);
const illustratedExample = examplesData.find(example => example.image && example.id === '100001');
if (illustratedExample) {
    const figure = discoveryElement('figure', 'demo-discovery-figure');
    const picture = discoveryElement('img', 'demo-discovery-image');
    picture.src = illustratedExample.image;
    picture.alt = discoveryText.image;
    picture.loading = 'lazy';
    picture.width = 288;
    picture.height = 216;
    figure.append(picture, discoveryElement('figcaption', 'demo-discovery-credit', localizeImageCaption(illustratedExample.caption, ui)));
    discoveryHero.append(figure);
}
const examplesGroups = discoveryElement('div', 'demo-example-groups');
const examplesIntro = discoveryElement('div', 'demo-examples-intro');
examplesIntro.append(discoveryElement('h2', 'demo-examples-title', discoveryText.examples),
    discoveryElement('p', 'demo-examples-instruction', discoveryText.choose));
discovery.append(discoveryHero, examplesIntro, examplesGroups,
    discoveryElement('p', 'demo-discovery-search-hint', discoveryText.search));
document.getElementById('start-screen').append(discovery);
const examplesReturn = discoveryElement('a', 'demo-examples-return', `← ${discoveryText.back}`);
document.getElementById('start-screen').after(examplesReturn);

function selectedDemoLanguages() {
    const choice = document.getElementById('demo-language-pair');
    const params = new URL(location.href).searchParams;
    // The app also restores saved choices when the URL has no language pair.
    return {
        source: choice.dataset.sourceLanguage || params.get('source') || config.initialSourceLanguage,
        target: choice.dataset.targetLanguage || params.get('target') || config.initialTargetLanguage
    };
}
function renderDiscoveryExamples() {
    const { source } = selectedDemoLanguages();
    examplesReturn.href = location.href;
    examplesGroups.replaceChildren();
    for (const kind of ['term', 'article']) {
        const available = examplesData.filter(example => example.kind === kind && example.terms[source]);
        if (!available.length) continue;
        const group = discoveryElement('section', `demo-example-group demo-example-group-${kind}`);
        const labels = discoveryText.groups[kind];
        const heading = discoveryElement('h3', 'demo-examples-heading', labels.heading);
        heading.id = `demo-examples-heading-${kind}`;
        group.setAttribute('aria-labelledby', heading.id);
        const examplesList = discoveryElement('div', 'demo-examples');
        group.append(heading, discoveryElement('p', 'demo-examples-description', labels.description), examplesList);
        examplesGroups.append(group);
        available.forEach(example => {
            const term = example.terms[source];
            const button = discoveryElement('button', 'demo-example');
            button.type = 'button';
            button.setAttribute('aria-label', `${discoveryText.open}: ${term}`);
            button.append(discoveryElement('span', 'demo-example-topic', labels.topic),
                discoveryElement('span', 'demo-example-term', term));
            const arrow = discoveryElement('span', 'demo-example-arrow', '↗');
            arrow.setAttribute('aria-hidden', 'true');
            button.append(arrow);
            button.addEventListener('click', () => {
                const search = document.getElementById('search-field');
                if (search.disabled) return;
                search.value = term;
                search.dispatchEvent(new Event('input', { bubbles: true }));
                // Use the existing search selection path, including its language,
                // content loading and error handling, rather than a second data path.
                const exact = [...document.querySelectorAll('#suggestions .suggestion')]
                    .find(suggestion => suggestion.textContent.trim() === term);
                if (exact) exact.click();
                search.focus({ preventScroll: true });
                window.scrollTo({ top: 0, behavior: 'instant' });
            });
            examplesList.append(button);
        });
    }
}
renderDiscoveryExamples();
new MutationObserver(() => queueMicrotask(renderDiscoveryExamples))
    .observe(document.getElementById('demo-language-pair'), { childList: true, characterData: true, subtree: true });
['wiki', 'inspector', 'translator', 'demo-ai'].forEach((id, index) => {
    const button = document.getElementById(id);
    button.append(discoveryElement('span', 'demo-mode-hint', discoveryText.modes[index]));
    button.title = discoveryText.modes[index];
});

// These editorial samples use designations from the published demo termbase.
// They go through the existing input and analysis flow, without an AI request.
const inspectorSamples = {
    'de-DE': [
        'Im Versuchsprotokoll zur Pilzzucht mit Kräuterseitling werden Myzel, Fruchtkörper und Pilzspore beschrieben. Das Myzel bildet ein Pilzgeflecht; für Fruchtkörper steht in einer Notiz auch Pilzfruchtkörper. Die Kurzform Spore ist im eindeutigen Pilzkontext verständlich.\n\nEin älterer Entwurf verwendet dafür Pilzwurzel, Pilzfrucht und Pilzsamen. Diese Benennungen sind im Demo-Bestand unerwünscht. Bei der Überarbeitung sollen die Vorzugsbenennungen eingesetzt werden. Außerdem werden Beimpfung, Temperatur und pH-Wert dokumentiert.',
        'Eine Redaktion überarbeitet drei Einträge für einen Pilzkatalog. Zum ersten Begriff stehen Myzel, Pilzgeflecht und Pilzwurzel in den Entwürfen. Der zweite Eintrag verwendet Fruchtkörper, Pilzfruchtkörper und Pilzfrucht. Beim dritten finden sich Pilzspore, Spore und Pilzsamen.\n\nWelche Benennungen empfiehlt der Terminologiebestand, welche lässt er als Alternative zu und welche sollen ersetzt werden? Die Redaktion gleicht die Varianten ab und verwendet für die Endfassung jeweils die Vorzugsbenennung.'
    ],
    'en-US': [
        'The trial log for mushroom cultivation with king oyster mushroom describes mycelium, fruiting body and fungal spore. A note uses mycelial network and fruit body as alternatives. The short form spore is clear when the fungal context is explicit.\n\nAn older draft uses fungal root, fungal fruit and fungal seed instead. These designations are deprecated in the demo termbase. During editing, they should be replaced by the preferred designations. The log also records inoculation, temperature and pH.',
        'An editorial team is revising three entries for a mushroom catalogue. The first draft uses mycelium, mycelial network and fungal root. The second uses fruiting body, fruit body and fungal fruit. The third contains fungal spore, spore and fungal seed.\n\nWhich designations does the termbase recommend, which does it allow as alternatives and which should be replaced? The team checks the variants and uses the preferred designation in the final version of each entry.'
    ]
};
const inspectorSampleText = ui === 'de' ? {
    title: 'Jetzt ausprobieren', names: ['Pilzzucht', 'Benennungen prüfen'],
    instruction: language => `Demotext auf ${language} einsetzen. Dann „Analysieren“ wählen.`,
    unavailable: 'Demotexte sind auf Deutsch und Englisch verfügbar. Wählen Sie eine dieser Inhaltssprachen.',
    translatorUnavailable: 'Wählen Sie für einen Demotext Deutsch oder Englisch als erste Inhaltssprache (Ausgangssprache).',
    restore: 'Vorherigen Text wiederherstellen', inserted: 'Demotext eingesetzt. Mit „Analysieren“ starten.',
    restored: 'Vorheriger Text wiederhergestellt.', languages: { 'de-DE': 'Deutsch', 'en-US': 'Englisch' }
} : {
    title: 'Try it now', names: ['Mushroom cultivation', 'Check designations'],
    instruction: language => `Insert a demo text in ${language}, then select “Analyze”.`,
    unavailable: 'Demo texts are available in German and English. Select one of these content languages.',
    translatorUnavailable: 'To use a demo text, select German or English as the first content language (source language).',
    restore: 'Restore previous text', inserted: 'Demo text inserted. Select “Analyze” to start.',
    restored: 'Previous text restored.', languages: { 'de-DE': 'German', 'en-US': 'English' }
};
const samplePanel = discoveryElement('div', 'demo-inspector-samples');
samplePanel.hidden = true;
samplePanel.setAttribute('role', 'group');
samplePanel.setAttribute('aria-labelledby', 'demo-inspector-samples-title');
const sampleTitle = discoveryElement('p', 'demo-inspector-samples-title', inspectorSampleText.title);
sampleTitle.id = 'demo-inspector-samples-title';
const sampleHint = discoveryElement('p', 'demo-inspector-samples-hint');
sampleHint.id = 'demo-inspector-samples-hint';
samplePanel.setAttribute('aria-describedby', sampleHint.id);
const sampleActions = discoveryElement('div', 'demo-inspector-samples-actions');
const sampleStatus = discoveryElement('p', 'visually-hidden');
sampleStatus.setAttribute('role', 'status');
sampleStatus.setAttribute('aria-live', 'polite');
const sampleInput = document.getElementById('mining-text-input');
const analyzeButton = document.getElementById('mining-analyze-button');
const miningResults = document.getElementById('mining-container');
function addBackToTextButton() {
    if (!miningResults.firstElementChild || miningResults.querySelector('.demo-back-to-text')) return;
    let toolbar = miningResults.querySelector('.term-toolbar');
    if (!toolbar) {
        // An analysis without matches still needs a way back to the editor.
        if (!miningResults.querySelector('.empty-state')) return;
        toolbar = discoveryElement('div', 'term-toolbar');
        miningResults.prepend(toolbar);
    }
    const button = discoveryElement('button', 'demo-back-to-text', ui === 'de' ? 'Zurück zum Text' : 'Back to text');
    button.type = 'button';
    button.setAttribute('aria-controls', 'mining-text-input');
    const arrow = discoveryElement('span', '', '↑');
    arrow.setAttribute('aria-hidden', 'true');
    button.prepend(arrow);
    button.addEventListener('click', () => {
        sampleInput.focus({ preventScroll: true });
        document.getElementById('mining-input-panel').scrollIntoView({
            block: 'start',
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
    });
    toolbar.prepend(button);
}
// The app rebuilds results on analysis and mode/language changes. Observe only
// direct children so adding the toolbar action cannot trigger a render loop.
new MutationObserver(addBackToTextButton).observe(miningResults, { childList: true });
addBackToTextButton();
analyzeButton.addEventListener('click', () => {
    // Wait until the app's analysis handler has rendered its results and
    // removed the introduction, regardless of module listener registration order.
    requestAnimationFrame(() => {
        const results = document.getElementById('mining-container');
        if (analyzeButton.disabled || !results?.firstElementChild || !results.getClientRects().length) return;
        const firstResult = results.querySelector('.term-clickable') || results.querySelector('.empty-state');
        if (firstResult?.matches('.empty-state')) firstResult.tabIndex = -1;
        firstResult?.focus({ preventScroll: true });
        results.scrollIntoView({
            block: 'start',
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
    });
});
let previousSampleInput = null;
let sampleInsertionAnimation;
function highlightSampleInsertion() {
    sampleInsertionAnimation?.cancel();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sampleInsertionAnimation = sampleInput.animate([
        { boxShadow: '0 0 0 6px var(--focus-shadow)' },
        { boxShadow: '0 0 0 3px var(--focus-shadow)' }
    ], { duration: 360, easing: 'ease-out' });
}
function inspectorSampleLanguage() {
    const { source, target } = selectedDemoLanguages();
    // Translator analyzes only the source language; Inspector checks both.
    if (document.getElementById('translator').getAttribute('aria-pressed') === 'true') {
        return inspectorSamples[source] ? source : undefined;
    }
    return [source, target].find(code => inspectorSamples[code]);
}
function replaceInspectorInput(value) {
    // Clearing through the app also removes results that belong to the old text.
    document.getElementById('mining-clear-button').click();
    sampleInput.value = value;
    sampleInput.dispatchEvent(new Event('input', { bubbles: true }));
    sampleInput.focus({ preventScroll: true });
}
const restoreSampleInput = discoveryElement('button', 'demo-inspector-restore', inspectorSampleText.restore);
restoreSampleInput.type = 'button';
restoreSampleInput.hidden = true;
restoreSampleInput.addEventListener('click', () => {
    if (previousSampleInput === null) return;
    replaceInspectorInput(previousSampleInput);
    previousSampleInput = null;
    restoreSampleInput.hidden = true;
    sampleStatus.textContent = inspectorSampleText.restored;
});
const sampleButtons = inspectorSampleText.names.map((name, index) => {
    const button = discoveryElement('button', 'demo-inspector-sample-button', name);
    button.type = 'button';
    const arrow = discoveryElement('span', 'demo-inspector-sample-arrow', '→');
    arrow.setAttribute('aria-hidden', 'true');
    button.append(arrow);
    button.addEventListener('click', () => {
        const language = inspectorSampleLanguage();
        if (!language || document.getElementById('search-field').disabled) return;
        previousSampleInput = sampleInput.value || null;
        replaceInspectorInput(inspectorSamples[language][index]);
        restoreSampleInput.hidden = previousSampleInput === null;
        sampleStatus.textContent = inspectorSampleText.inserted;
        highlightSampleInsertion();
    });
    sampleActions.append(button);
    return button;
});
sampleActions.append(restoreSampleInput);
samplePanel.append(sampleTitle, sampleHint, sampleActions, sampleStatus);
document.getElementById('mining-input-panel').append(samplePanel);
function updateInspectorSamples() {
    const translatorActive = document.getElementById('translator').getAttribute('aria-pressed') === 'true';
    samplePanel.hidden = !translatorActive && document.getElementById('inspector').getAttribute('aria-pressed') !== 'true';
    const language = inspectorSampleLanguage();
    const busy = document.getElementById('search-field').disabled;
    sampleHint.textContent = language ? inspectorSampleText.instruction(inspectorSampleText.languages[language])
        : translatorActive ? inspectorSampleText.translatorUnavailable : inspectorSampleText.unavailable;
    sampleButtons.forEach(button => {
        button.disabled = busy || !language;
        button.title = sampleHint.textContent;
    });
    restoreSampleInput.disabled = busy;
}
const sampleObserver = new MutationObserver(updateInspectorSamples);
sampleObserver.observe(document.getElementById('inspector'), { attributes: true, attributeFilter: ['aria-pressed'] });
sampleObserver.observe(document.getElementById('translator'), { attributes: true, attributeFilter: ['aria-pressed'] });
sampleObserver.observe(document.getElementById('demo-language-pair'), { childList: true, characterData: true, subtree: true });
sampleObserver.observe(document.getElementById('search-field'), { attributes: true, attributeFilter: ['disabled'] });
updateInspectorSamples();
