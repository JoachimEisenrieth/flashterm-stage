import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

import { createMiningResultSummary } from '../../src/app/mining-result-summary.js';
import { createMiningResultSummary as createDemoMiningResultSummary } from '../../demo/src/app/mining-result-summary.js';
import * as demoMining from '../../demo/src/app/term-mining.js';
import { usesPublishedTerminology } from '../../demo/src/app/terminology-source.js';
import { createPublishedTerminologyRepository } from '../../demo/src/repositories/published-terminology-repository.js';
import { config } from '../../demo/demo-settings.js';

const read = relative => readFileSync(new URL(relative, import.meta.url), 'utf8');
const readJson = relative => JSON.parse(read(relative).replace(/^\uFEFF/u, ''));
const stageLabels = readJson('../../json/translations.json');
const demoLabels = readJson('../../demo/json/translations.json');
const { fixtures } = readJson('../../releases/demo-2026-11-26/evidence/integration-results.json');
const publication = readJson(`../../demo/${config.publicationPath.replace(/^\/demo\//u, '')}`);
const repository = createPublishedTerminologyRepository({ loadPublication: async () => publication });
const languageOptions = await repository.getLanguages('de-DE');
const termsByLanguage = Object.fromEntries(await Promise.all(languageOptions.map(async ({ code }) => (
    [code, await repository.getTerms(code)]
))));

const implementations = [
    ['Stage', createMiningResultSummary, stageLabels],
    ['Demo', createDemoMiningResultSummary, demoLabels]
];
const empty = () => ({ rejected: {}, alternative: {}, preferred: {} });
const germanHint = 'Mehrere Einträge können sich auf dieselbe Textstelle beziehen.';
const englishHint = 'Several entries may refer to the same position in the text.';

for (const [name, summarize, labels] of implementations) {
    test(`${name}: localized zero, singular and plural counts describe entries and text positions`, () => {
        const single = demoMining.extractTermsFromText('Myzel', [
            { conceptID: 'MYCELIUM', term: 'Myzel', weighting: 2 }
        ]);
        const repeated = demoMining.extractTermsFromText('Myzel, Myzel und Pilz.', [
            { conceptID: 'MYCELIUM', term: 'Myzel', weighting: 2 },
            { conceptID: 'FUNGUS', term: 'Pilz', weighting: 2 }
        ]);

        for (const [found, entries, occurrences, german, english] of [
            [empty(), 0, 0, '0 Einträge · 0 Fundstellen', '0 entries · 0 occurrences'],
            [single, 1, 1, '1 Eintrag · 1 Fundstelle', '1 entry · 1 occurrence'],
            [repeated, 2, 3, '2 Einträge · 3 Fundstellen', '2 entries · 3 occurrences']
        ]) {
            for (const [language, expected] of [['de-DE', german], ['en-GB', english]]) {
                assert.deepEqual(summarize(found, labels[language]), {
                    entryCount: entries, occurrenceCount: occurrences, text: expected, note: ''
                });
            }
        }
        assert.equal(summarize(single).text, '1 entry · 1 occurrence');
    });
}

const browserSource = read('../../demo/flashterm.js');

// Evaluate complete functions from the actual browser controller, as in the
// existing integration verifier. Do not duplicate mining or rendering logic.
function browserFunction(name) {
    const start = browserSource.match(new RegExp(`^(?:async )?function ${name}\\s*\\(`, 'm'))?.index;
    assert.notEqual(start, undefined, `Browser function ${name} is available`);
    for (let end = browserSource.indexOf('}', start); end >= 0; end = browserSource.indexOf('}', end + 1)) {
        const source = browserSource.slice(start, end + 1);
        try {
            new vm.Script(`(${source})`);
            return source;
        } catch (error) {
            if (!(error instanceof SyntaxError)) throw error;
        }
    }
    throw new Error(`Cannot parse browser function ${name}`);
}

const browserCode = [
    'getRatingLegend', 'checksBothLanguages', 'getMiningSource', 'mineTextInLanguages',
    'retrievePreferredTerm', 'displayMinedTerms', 'termMining'
].map(browserFunction).join('\n\n');

function element() {
    const attributes = new Map();
    const children = [];
    return {
        innerHTML: '', textContent: '', children,
        classList: { add() {}, contains() { return false; } },
        setAttribute: (name, value) => attributes.set(name, String(value)),
        getAttribute: name => attributes.get(name) ?? null,
        append: (...nodes) => children.push(...nodes),
        appendChild: node => children.push(node),
        addEventListener() {}, focus() {}, querySelectorAll: () => []
    };
}

function makeHarness({ mode = 'inspector', language = 'de-DE', sourceTerms, targetTerms } = {}) {
    const miningDiv = element();
    const miningStatus = element();
    const descendants = new Map();
    miningDiv.querySelector = selector => {
        if (!descendants.has(selector)) descendants.set(selector, element());
        return descendants.get(selector);
    };
    const translator = { classList: { contains: name => name === 'active' && mode === 'translator' } };
    const context = vm.createContext({
        console,
        ...demoMining, createMiningResultSummary: createDemoMiningResultSummary,
        usesPublishedTerminology, effectiveTerminologyConfig: config,
        sourceLanguage: 'de-DE', targetLanguage: 'en-US',
        sourceTermList: sourceTerms ?? termsByLanguage['de-DE'],
        targetTermList: targetTerms ?? termsByLanguage['en-US'],
        cachedLanguageOptions: languageOptions,
        guiLanguage: language, translations: demoLabels,
        savedText: '', foundTerms: empty(), searchField: {}, miningDiv, miningStatus,
        getCurrentMode: () => mode,
        ratingIcons: { preferred: '', alternative: '', rejected: '' },
        // DOMPurify and browser layout are separate from this controller test.
        sanitizeHtml: html => html,
        handleError(message, error) { throw error ?? new Error(message); },
        exportTermsToExcel() {}, exportTermsToCsv() {}, exportTerms() {},
        document: {
            getElementById(id) {
                assert.equal(id, 'translator');
                return translator;
            },
            createElement: () => element(),
            createTextNode: text => ({ textContent: text })
        }
    });
    vm.runInContext(browserCode, context);
    return {
        miningDiv, miningStatus,
        run(text) {
            context.savedText = text;
            context.termMining(false);
            return context.checksBothLanguages()
                ? demoMining.groupInspectorMatches(context.foundTerms) : context.foundTerms;
        }
    };
}

function assertRenderedSummary(harness, text, note = '') {
    // These assertions inspect output produced by displayMinedTerms, not its source.
    const visibleCount = harness.miningDiv.innerHTML.match(/<p class="mining-result-counts">([^<]*)<\/p>/u)?.[1];
    const visibleNote = harness.miningDiv.innerHTML.match(/<p class="mining-result-note">([^<]*)<\/p>/u)?.[1] ?? '';
    assert.equal(visibleCount, text, 'The visible summary reports the intended totals');
    assert.equal(visibleNote, note, 'The visible explanation appears only for shared positions');
    assert.equal(harness.miningStatus.textContent, note ? `${text}. ${note}` : text,
        'The existing live region announces the same summary and explanation');
    assert.match(harness.miningDiv.innerHTML, /class="mining-result-summary" aria-hidden="true"/u,
        'The duplicate visible summary is hidden from accessibility announcements');
}

test('Inspector groups Spore/spore across languages without counting positions or entries twice', () => {
    const harness = makeHarness({
        sourceTerms: [{ conceptID: 'SPORE', term: 'Spore', weighting: 1 }],
        targetTerms: [{ conceptID: 'SPORE', term: 'spore', weighting: 1 }]
    });
    const grouped = harness.run('Spore, spore.');
    const rows = Object.values(grouped.alternative);
    assert.equal(rows.length, 1);
    assert.deepEqual(rows[0].variants.map(variant => variant.language), ['de-DE', 'en-US']);
    for (const [, summarize, labels] of implementations) {
        assert.deepEqual(summarize(grouped, labels['de-DE']), {
            entryCount: 1, occurrenceCount: 2, text: '1 Eintrag · 2 Fundstellen', note: ''
        });
    }
    assertRenderedSummary(harness, '1 Eintrag · 2 Fundstellen');
});

test('Bank retains two concepts but contributes only one overall text position', () => {
    for (const [language, expected, note] of [
        ['de-DE', '2 Einträge · 1 Fundstelle', germanHint],
        ['en-GB', '2 entries · 1 occurrence', englishHint]
    ]) {
        const harness = makeHarness({
            language,
            sourceTerms: [
                { conceptID: 'FINANCE', term: 'Bank', weighting: 2 },
                { conceptID: 'SEAT', term: 'Bank', weighting: 2 }
            ], targetTerms: []
        });
        const grouped = harness.run('Bank');
        assert.equal(Object.keys(grouped.preferred).length, 2);
        for (const [, summarize, labels] of implementations) {
            assert.deepEqual(summarize(grouped, labels[language]), {
                entryCount: 2, occurrenceCount: 1, text: expected, note
            });
        }
        assertRenderedSummary(harness, expected, note);
    }
});

test('the same position with different ratings remains two entries and one occurrence', () => {
    const harness = makeHarness({
        sourceTerms: [{ conceptID: 'SPORE', term: 'Spore', weighting: 1 }],
        targetTerms: [{ conceptID: 'SPORE', term: 'spore', weighting: 2 }]
    });
    const grouped = harness.run('Spore');
    assert.equal(Object.keys(grouped.alternative).length, 1);
    assert.equal(Object.keys(grouped.preferred).length, 1);
    for (const [, summarize, labels] of implementations) {
        assert.deepEqual(summarize(grouped, labels['de-DE']), {
            entryCount: 2, occurrenceCount: 1, text: '2 Einträge · 1 Fundstelle', note: germanHint
        });
    }
    assertRenderedSummary(harness, '2 Einträge · 1 Fundstelle', germanHint);
});

for (const [fixture, mode, entries, occurrences] of [
    ['firstText', 'inspector', 2, 6],
    ['firstText', 'translator', 2, 6],
    ['secondText', 'inspector', 2, 3],
    ['secondText', 'translator', 2, 3],
    ['mixed', 'inspector', 6, 7],
    ['mixed', 'translator', 4, 5]
]) {
    test(`actual demo publication: ${fixture} in ${mode} displays ${entries} entries and ${occurrences} occurrences`, () => {
        for (const [language, expected] of [
            ['de-DE', `${entries} Einträge · ${occurrences} Fundstellen`],
            ['en-GB', `${entries} entries · ${occurrences} occurrences`]
        ]) {
            const harness = makeHarness({ mode, language });
            const grouped = harness.run(fixtures[fixture]);
            assert.deepEqual(createDemoMiningResultSummary(grouped, demoLabels[language]), {
                entryCount: entries, occurrenceCount: occurrences, text: expected, note: ''
            });
            assertRenderedSummary(harness, expected);
            assert.ok(harness.miningDiv.innerHTML.includes(demoLabels[language].found_terms_heading),
                'The table uses the localized designation heading');
        }
    });
}

test('rerunning with no matches clears the previous result and announces localized zero counts', () => {
    for (const [language, expected] of [
        ['de-DE', '0 Einträge · 0 Fundstellen'], ['en-GB', '0 entries · 0 occurrences']
    ]) {
        for (const mode of ['inspector', 'translator']) {
            const harness = makeHarness({ mode, language });
            harness.run(fixtures.firstText);
            const found = harness.run('Qzxvbnm');
            assert.equal(createDemoMiningResultSummary(found).entryCount, 0);
            assertRenderedSummary(harness, expected);
            assert.ok(harness.miningDiv.innerHTML.includes(demoLabels[language].no_terms_found));
            assert.doesNotMatch(harness.miningDiv.innerHTML, /<table\b/u, 'No stale result table remains');
        }
    }
});
