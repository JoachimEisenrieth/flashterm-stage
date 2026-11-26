import assert from 'node:assert/strict';
import test from 'node:test';

import { rankTermSuggestions } from '../../src/app/search-ranking.js';

const names = records => records.map(record => record.term);

test('ranks exact matches before prefix and contained matches', () => {
    const terms = [
        { conceptID: 'INSIDE', term: 'Königsausternpilz', weighting: 2 },
        { conceptID: 'PREFIX', term: 'Austernseitling', weighting: 1 },
        { conceptID: 'EXACT', term: 'Auster', weighting: 0 },
        { conceptID: 'OTHER', term: 'Myzel', weighting: 2 }
    ];

    assert.deepEqual(names(rankTermSuggestions(terms, 'Auster')), [
        'Auster', 'Austernseitling', 'Königsausternpilz'
    ]);
    assert.deepEqual(rankTermSuggestions(terms, 'Auster').map(record => record.weighting), [0, 1, 2]);
});

test('keeps matching synonyms together using the strongest match of their concept', () => {
    const terms = [
        { conceptID: 'FILTER', term: 'PARI Filter', weighting: 1 },
        { conceptID: 'FILTER-PAD', term: 'Filtervlies', weighting: 2 },
        { conceptID: 'FILTER', term: 'Filter', weighting: 2 },
        { conceptID: 'FILTER', term: 'Feinstaubabscheider', weighting: 1 },
        { conceptID: 'FILTER', term: 'Filtereinsatz', weighting: 0 }
    ];

    assert.deepEqual(names(rankTermSuggestions(terms, 'Filter')), [
        'Filter', 'Filtereinsatz', 'PARI Filter', 'Filtervlies'
    ]);
});

test('retains source order for equally ranked concepts and their matching synonyms', () => {
    const terms = [
        { conceptID: 'FIRST', term: 'Austernpilz' },
        { conceptID: 'SECOND', term: 'Austernseitling' },
        { conceptID: 'FIRST', term: 'Austernschwamm' },
        { conceptID: 'THIRD', term: 'Auster' },
        { conceptID: 'SECOND', term: 'Austernseitling rosa' }
    ];

    assert.deepEqual(names(rankTermSuggestions(terms, 'Au')), [
        'Austernpilz', 'Austernschwamm', 'Austernseitling', 'Austernseitling rosa', 'Auster'
    ]);
});

test('treats case and composed or decomposed accents consistently for all ranks', () => {
    const terms = [
        { conceptID: 'INSIDE', term: 'Weißes Mycélium' },
        { conceptID: 'PREFIX', term: 'mycélium végétatif' },
        { conceptID: 'EXACT', term: 'MYCE\u0301LIUM' }
    ];

    assert.deepEqual(names(rankTermSuggestions(terms, 'mycélium')), [
        'MYCE\u0301LIUM', 'mycélium végétatif', 'Weißes Mycélium'
    ]);
});

test('treats punctuation in search input as literal text', () => {
    const terms = [
        { conceptID: 'LANGUAGE', term: 'C++' },
        { conceptID: 'BUILDER', term: 'C++Builder' },
        { conceptID: 'GUIDE', term: 'Einführung in C++' },
        { conceptID: 'OTHER', term: 'CCC' }
    ];

    assert.deepEqual(names(rankTermSuggestions(terms, 'C++')), [
        'C++', 'C++Builder', 'Einführung in C++'
    ]);
    assert.deepEqual(rankTermSuggestions(terms, '['), []);
});

test('supports prefix-only suggestions without including contained matches', () => {
    const terms = [
        { conceptID: 'FILTER', term: 'PARI Filter' },
        { conceptID: 'PAD', term: 'Filtervlies' },
        { conceptID: 'FILTER', term: 'Filter' }
    ];

    assert.deepEqual(names(rankTermSuggestions(terms, 'Filter', { mode: 'startsWith' })), [
        'Filter', 'Filtervlies'
    ]);
});

test('keeps records without concept IDs independent and accepts numeric concept IDs', () => {
    const terms = [
        { term: 'Brauner Austernpilz' },
        { conceptID: null, term: 'Austernpilz rosa' },
        { conceptID: '', term: 'Au' },
        { conceptID: 0, term: 'Gelber Austernpilz' },
        { conceptID: '0', term: 'Austernseitling gelb' }
    ];

    assert.deepEqual(names(rankTermSuggestions(terms, 'Au')), [
        'Au', 'Austernpilz rosa', 'Austernseitling gelb', 'Gelber Austernpilz', 'Brauner Austernpilz'
    ]);
});

test('does not mutate records, discard duplicate designations or return results for empty input', () => {
    const first = Object.freeze({ conceptID: 'FIRST', term: 'Myzel', weighting: 2 });
    const second = Object.freeze({ conceptID: 'SECOND', term: 'Myzel', weighting: 1 });
    const terms = Object.freeze([first, second]);
    const matches = rankTermSuggestions(terms, 'myzel');

    assert.deepEqual(matches, [first, second]);
    assert.equal(matches[0], first);
    assert.equal(matches[1], second);
    assert.deepEqual(rankTermSuggestions(terms, ''), []);
    assert.deepEqual(rankTermSuggestions(terms, '   '), []);
    assert.deepEqual(rankTermSuggestions(terms, 'unbekannt'), []);
});
