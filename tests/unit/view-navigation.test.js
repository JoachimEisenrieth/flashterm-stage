import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const browserSource = readFileSync(new URL('../../flashterm.js', import.meta.url), 'utf8');

// Exercise the browser controller itself without starting authentication or data loading.
function browserFunction(name) {
    const start = browserSource.search(new RegExp(`^(?:async )?function ${name}\\(`, 'm'));
    assert.notEqual(start, -1, `Browser function ${name} is available`);
    const end = browserSource.indexOf('\n}', start);
    assert.notEqual(end, -1, `Browser function ${name} has an end`);
    return browserSource.slice(start, end + 2);
}

const navigationCode = ['switchMode', 'getCurrentMode', 'showWiki'].map(browserFunction).join('\n');

function element() {
    const classes = new Set();
    const attributes = new Map();
    return {
        innerHTML: '', textContent: '', value: '', style: {}, hidden: false,
        classList: {
            add: name => classes.add(name),
            remove: name => classes.delete(name),
            contains: name => classes.has(name),
            toggle(name, force = !classes.has(name)) {
                if (force) classes.add(name);
                else classes.delete(name);
                return force;
            }
        },
        setAttribute: (name, value) => attributes.set(name, String(value)),
        getAttribute: name => attributes.get(name) ?? null,
        querySelectorAll: () => []
    };
}

function deferred() {
    let resolve;
    const promise = new Promise(complete => { resolve = complete; });
    return { promise, resolve };
}

const concept = id => ({ id, languages: [{ code: 'de-DE' }, { code: 'fr-FR' }] });

function navigationContext({ savedText = '', getConcept = async id => concept(id) } = {}) {
    const elements = new Map();
    const byId = id => {
        if (!elements.has(id)) elements.set(id, element());
        return elements.get(id);
    };
    const mined = [];
    const renderedConcepts = [];
    const context = vm.createContext({
        document: { getElementById: byId, querySelectorAll: () => [] },
        window: { location: { origin: 'https://example.invalid' } },
        wiki: byId('wiki'), inspector: byId('inspector'), translator: byId('translator'),
        inspectorStartScreen: byId('inspector-start-screen'),
        translatorStartScreen: byId('translator-start-screen'),
        startScreen: byId('start-screen'), miningInputPanel: byId('mining-input-panel'),
        miningDiv: byId('mining-container'), miningStatus: byId('mining-status'),
        inspectionLanguageControl: byId('inspection-language-control'), searchField: byId('search-field'),
        sourceLanguage: 'de-DE', targetLanguage: 'fr-FR', guiLanguage: 'de-DE',
        selectedTerm: '', selectedConceptID: null, savedText,
        wikiDisplayRequest: 0,
        languageChangePending: false, modeLanguages: { wiki: null, review: null },
        cachedLanguageOptions: [{ code: 'de-DE' }, { code: 'fr-FR' }],
        effectiveTerminologyConfig: { dataSource: 'snapshot' },
        usesPublishedTerminology: () => true,
        terminologyRepository: { getConcept },
        async switchLanguages() {},
        termMining() {
            mined.push({ mode: context.getCurrentMode(), text: context.savedText });
            byId('mining-container').innerHTML = `${context.getCurrentMode()}: ${context.savedText}`;
        },
        updateModeText() {}, hideSuggestions() {}, createWikiLanguageMenus() {},
        createConceptViewModel: value => value,
        updateDOMElements(value) {
            renderedConcepts.push(value.id);
            byId('wiki-container').innerHTML = `Concept ${value.id}`;
        },
        getTerminologyImageBasePath: () => '',
        renderInternationalTerms() {}, hideEmptySections() {}, highlightSelectedLanguage() {},
        console: {
            log() {},
            error(message, error) { throw error || new Error(message); }
        }
    });
    vm.runInContext(navigationCode, context);
    byId('inspector').classList.add('active');
    byId('inspector').setAttribute('aria-pressed', 'true');
    byId('translator').setAttribute('aria-pressed', 'false');
    byId('wiki').setAttribute('aria-pressed', 'false');
    byId('mining-container').style.display = 'block';
    byId('wiki-container').style.display = 'none';
    return { context, byId, mined, renderedConcepts };
}

test('accepted review mode changes rerender saved text after selecting the new mode', async () => {
    const { context, byId, mined } = navigationContext({ savedText: 'Myzel im Substrat.' });

    await context.switchMode('translator');

    assert.equal(context.getCurrentMode(), 'translator');
    assert.equal(byId('translator').getAttribute('aria-pressed'), 'true');
    assert.equal(byId('inspector').getAttribute('aria-pressed'), 'false');
    assert.equal(byId('mining-container').style.display, 'block');
    assert.equal(byId('wiki-container').style.display, 'none');
    assert.equal(byId('mining-input-panel').classList.contains('hidden'), false);
    assert.equal(byId('inspector-start-screen').classList.contains('hidden'), true);
    assert.equal(byId('translator-start-screen').classList.contains('hidden'), true);
    assert.equal(byId('mining-container').innerHTML, 'translator: Myzel im Substrat.');

    await context.switchMode('inspector');

    assert.equal(context.getCurrentMode(), 'inspector');
    assert.equal(byId('mining-container').innerHTML, 'inspector: Myzel im Substrat.');
    assert.deepEqual(mined, [
        { mode: 'translator', text: 'Myzel im Substrat.' },
        { mode: 'inspector', text: 'Myzel im Substrat.' }
    ]);
});

test('empty review modes clear previous results and display only their own introduction', async () => {
    const { context, byId, mined } = navigationContext();

    for (const mode of ['translator', 'inspector']) {
        byId('mining-container').innerHTML = 'Previous analysis';
        byId('mining-status').textContent = '3 terms found';

        await context.switchMode(mode);

        assert.equal(context.getCurrentMode(), mode);
        assert.equal(byId('mining-container').innerHTML, '');
        assert.equal(byId('mining-status').textContent, '');
        assert.equal(byId('inspector-start-screen').classList.contains('hidden'), mode !== 'inspector');
        assert.equal(byId('translator-start-screen').classList.contains('hidden'), mode !== 'translator');
    }
    assert.deepEqual(mined, []);
});

test('a delayed concept response cannot replace a newer review mode', async () => {
    const detail = deferred();
    const { context, byId, renderedConcepts } = navigationContext({
        savedText: 'Myzel', getConcept: () => detail.promise
    });

    const pendingDetail = context.showWiki('Myzel', 'mycelium', 'de-DE', 'fr-FR');
    await context.switchMode('translator');
    detail.resolve(concept('mycelium'));
    await pendingDetail;

    assert.equal(context.getCurrentMode(), 'translator');
    assert.equal(byId('mining-container').style.display, 'block');
    assert.equal(byId('mining-container').innerHTML, 'translator: Myzel');
    assert.equal(byId('wiki-container').style.display, 'none');
    assert.deepEqual(renderedConcepts, []);
});

test('only the latest requested concept is displayed when responses arrive out of order', async () => {
    const first = deferred();
    const second = deferred();
    const { context, byId, renderedConcepts } = navigationContext({
        getConcept: id => id === 'first' ? first.promise : second.promise
    });

    const firstRequest = context.showWiki('Myzel', 'first', 'de-DE', 'fr-FR');
    const secondRequest = context.showWiki('Fruchtkörper', 'second', 'de-DE', 'fr-FR');
    second.resolve(concept('second'));
    await secondRequest;
    first.resolve(concept('first'));
    await firstRequest;

    assert.deepEqual(renderedConcepts, ['second']);
    assert.equal(byId('wiki-container').innerHTML, 'Concept second');
    assert.equal(byId('wiki-container').style.display, 'block');
    assert.equal(byId('mining-container').style.display, 'none');
    assert.equal(context.selectedConceptID, 'second');
});

test('a rejected language-dependent mode change preserves the current view request', async () => {
    const detail = deferred();
    const { context, byId, mined, renderedConcepts } = navigationContext({
        savedText: 'Myzel', getConcept: () => detail.promise
    });
    context.modeLanguages.review = { source: 'de-DE', target: 'fr-FR' };
    context.switchLanguages = async () => { throw new Error('Language unavailable'); };

    const pendingDetail = context.showWiki('Myzel', 'mycelium', 'de-DE', 'fr-FR');
    const accepted = await context.switchMode('translator');

    assert.equal(accepted, false);
    assert.equal(context.getCurrentMode(), 'inspector');
    assert.equal(byId('inspector').getAttribute('aria-pressed'), 'true');
    assert.equal(byId('language-mode-error').hidden, false);
    assert.deepEqual(mined, []);

    detail.resolve(concept('mycelium'));
    await pendingDetail;

    assert.deepEqual(renderedConcepts, ['mycelium']);
    assert.equal(byId('wiki-container').innerHTML, 'Concept mycelium');
    assert.equal(byId('wiki-container').style.display, 'block');
});
