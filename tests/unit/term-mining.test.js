import assert from 'node:assert/strict';
import test from 'node:test';

import { createTermContexts, extractTermsFromText } from '../../src/app/term-mining.js';

function records(result, category) {
    return Object.values(result[category]).map(({ occurrences, ...record }) => record);
}

function recordsWithOccurrences(result, category) {
    return Object.values(result[category]);
}

test('classifies and counts terminology without depending on capitalization or accents', () => {
    const result = extractTermsFromText(
        'Der Vernebler, der VERNEBLER und ein Verneblér.',
        [
            { conceptID: 'DEVICE', term: 'Vernebler', weighting: 2 },
            { conceptID: 'DEVICE', term: 'Inhalationsgerät', weighting: 1 },
            { conceptID: 'DEVICE', term: 'Dampfgerät', weighting: 0 }
        ]
    );

    assert.deepEqual(records(result, 'preferred'), [{
        count: 3,
        conceptID: 'DEVICE',
        originalTerm: 'Vernebler'
    }]);
    assert.deepEqual(records(result, 'alternative'), []);
    assert.deepEqual(records(result, 'rejected'), []);
    assert.deepEqual(
        recordsWithOccurrences(result, 'preferred')[0].occurrences.map(({ start, end }) => (
            'Der Vernebler, der VERNEBLER und ein Verneblér.'.slice(start, end)
        )),
        ['Vernebler', 'VERNEBLER', 'Verneblér']
    );
});

test('uses Unicode-aware term boundaries for Latin and non-Latin scripts', () => {
    const result = extractTermsFromText(
        'Maske Masken; маска масками; قناع وقناع.',
        [
            { conceptID: 'DE', term: 'Maske', weighting: 2 },
            { conceptID: 'UK', term: 'маска', weighting: 2 },
            { conceptID: 'AR', term: 'قناع', weighting: 2 }
        ]
    );

    assert.deepEqual(records(result, 'preferred').map(record => record.conceptID).sort(), [
        'AR',
        'DE',
        'UK'
    ]);
    assert.ok(records(result, 'preferred').every(record => record.count === 1));
});

test('recognizes terms containing punctuation without matching longer words', () => {
    const result = extractTermsFromText(
        'C++ wird eingesetzt, C++Builder aber separat benannt.',
        [{ conceptID: 'LANGUAGE', term: 'C++', weighting: 2 }]
    );

    assert.equal(records(result, 'preferred')[0].count, 1);
});

test('keeps the longest terminology match at an overlapping position', () => {
    const result = extractTermsFromText(
        'Der PARI Filter wird ersetzt.',
        [
            { conceptID: 'FILTER', term: 'Filter', weighting: 2 },
            { conceptID: 'PARI-FILTER', term: 'PARI Filter', weighting: 1 }
        ]
    );

    assert.deepEqual(records(result, 'preferred'), []);
    assert.deepEqual(records(result, 'alternative'), [{
        count: 1,
        conceptID: 'PARI-FILTER',
        originalTerm: 'PARI Filter'
    }]);
});

test('mines a realistic German inspector paragraph', () => {
    const result = extractTermsFromText(
        'Vor der Inhalation wird die Maske am Vernebler befestigt. Danach wird der Vernebler gereinigt.',
        [
            { conceptID: 'INHALATION', term: 'Inhalation', weighting: 2 },
            { conceptID: 'MASK', term: 'Maske', weighting: 2 },
            { conceptID: 'NEBULISER', term: 'Vernebler', weighting: 2 }
        ]
    );

    assert.deepEqual(
        records(result, 'preferred').map(record => [record.originalTerm, record.count]),
        [['Inhalation', 1], ['Vernebler', 2], ['Maske', 1]]
    );
});

test('mines a realistic English translator paragraph without double-counting nested terms', () => {
    const result = extractTermsFromText(
        'Connect the nebuliser mask to the air inlet. Check the nebuliser mask before use.',
        [
            { conceptID: 'MASK', term: 'mask', weighting: 2 },
            { conceptID: 'NEBULISER-MASK', term: 'nebuliser mask', weighting: 2 },
            { conceptID: 'AIR-INLET', term: 'air inlet', weighting: 1 }
        ]
    );

    assert.deepEqual(records(result, 'preferred'), [{
        count: 2,
        conceptID: 'NEBULISER-MASK',
        originalTerm: 'nebuliser mask'
    }]);
    assert.deepEqual(records(result, 'alternative'), [{
        count: 1,
        conceptID: 'AIR-INLET',
        originalTerm: 'air inlet'
    }]);
});

test('retains separate concepts for an ambiguous designation', () => {
    const result = extractTermsFromText(
        'Die Bank wird geprüft.',
        [
            { conceptID: 'FINANCE', term: 'Bank', weighting: 2 },
            { conceptID: 'SEAT', term: 'Bank', weighting: 2 },
            { conceptID: 'FINANCE', term: 'Bank', weighting: 2 }
        ]
    );

    assert.deepEqual(records(result, 'preferred'), [
        { count: 1, conceptID: 'FINANCE', originalTerm: 'Bank' },
        { count: 1, conceptID: 'SEAT', originalTerm: 'Bank' }
    ]);
});

test('ignores incomplete records and reports unsupported weighting values once', () => {
    const invalidRecords = [];
    const result = extractTermsFromText(
        'Alpha Beta',
        [
            { conceptID: 'EMPTY', term: '   ', weighting: 2 },
            { conceptID: 'UNKNOWN', term: 'Alpha', weighting: 9 },
            { conceptID: 'VALID', term: 'Beta', weighting: 2 }
        ],
        { onInvalidWeighting: record => invalidRecords.push(record) }
    );

    assert.equal(invalidRecords.length, 1);
    assert.equal(invalidRecords[0].conceptID, 'UNKNOWN');
    assert.equal(records(result, 'preferred')[0].conceptID, 'VALID');
});

test('creates ordered, deduplicated and safely separated text contexts', () => {
    const text = 'Vorbereitung. Die <Maske> wird am Gerät befestigt. Danach wird die Maske gereinigt.';
    const firstStart = text.indexOf('Maske');
    const secondStart = text.lastIndexOf('Maske');
    const contexts = createTermContexts(text, [
        { start: secondStart, end: secondStart + 5 },
        { start: firstStart, end: firstStart + 5 },
        { start: firstStart, end: firstStart + 5 }
    ], 18);

    assert.equal(contexts.length, 2);
    assert.equal(contexts[0].match, 'Maske');
    assert.equal(contexts[1].match, 'Maske');
    assert.match(contexts[0].before, /</);
    assert.match(contexts[0].after, /> wird am Gerät/);
    assert.ok(contexts[0].after.endsWith('…'));
});

test('recognizes the French evaluation example regardless of capitalization', () => {
    const text = 'pleurote du panicaut brun; PLEUROTE DU PANICAUT BRUN.';
    const result = extractTermsFromText(text, [
        { conceptID: 'FUNGUS', term: 'Pleurote du Panicaut Brun', weighting: 2 }
    ], { language: 'fr-FR' });

    assert.deepEqual(records(result, 'preferred'), [{
        count: 2, conceptID: 'FUNGUS', originalTerm: 'Pleurote du Panicaut Brun'
    }]);
});

test('recognizes the six and three German text positions from the evaluation', () => {
    const firstText = 'Der Kräuterseitling, auch bekannt als Königsausternpilz, ist ein beliebter Speisepilz, '
        + 'der sich durch seinen festen, weißen Stiel und seinen braunen Hut auszeichnet. '
        + 'Die Kräuterseitlinge besitzen ein mildes, leicht nussiges Aroma und eine fleischige Konsistenz. '
        + 'Aufgrund ihrer vielseitigen Verwendungsmöglichkeiten eignen sich Kräuterseitlinge hervorragend '
        + 'zum Braten, Grillen oder Schmoren. Besonders geschätzt wird der Kräuterseitling als schmackhafte '
        + 'Alternative zu Fleisch. Auch die Zubereitung des Königsausternpilzes ist unkompliziert und macht '
        + 'ihn zu einer beliebten Zutat in zahlreichen Gerichten.';
    const secondText = 'Die Kräuterseitlinge besitzen ein mildes, leicht nussiges Aroma und eine fleischige '
        + 'Konsistenz. Aufgrund ihrer vielseitigen Verwendungsmöglichkeiten eignen sich Kräuterseitlinge '
        + 'hervorragend zum Braten, Grillen oder Schmoren. Auch die Zubereitung des Königsausternpilzes ist '
        + 'unkompliziert und macht ihn zu einer beliebten Zutat in zahlreichen Gerichten.';
    const termList = [
        { conceptID: 'FUNGUS', term: 'Kräuterseitling', weighting: 2 },
        { conceptID: 'FUNGUS', term: 'Königsausternpilz', weighting: 1 }
    ];

    for (const [text, preferredCount, alternativeCount] of [
        [firstText, 4, 2], [secondText, 2, 1]
    ]) {
        const result = extractTermsFromText(text, termList, { language: 'de-DE' });
        assert.deepEqual(records(result, 'preferred'), [{
            count: preferredCount, conceptID: 'FUNGUS', originalTerm: 'Kräuterseitling'
        }]);
        assert.deepEqual(records(result, 'alternative'), [{
            count: alternativeCount, conceptID: 'FUNGUS', originalTerm: 'Königsausternpilz'
        }]);
        assert.ok(recordsWithOccurrences(result, 'preferred')[0].occurrences.every(({ start, end }) => (
            /^Kräuterseitlinge?$/u.test(text.slice(start, end))
        )));
        assert.ok(recordsWithOccurrences(result, 'alternative')[0].occurrences.every(({ start, end }) => (
            /^Königsausternpilz(?:es)?$/u.test(text.slice(start, end))
        )));
    }
});

test('enables limited noun endings only for an explicit German language', () => {
    const termList = [{ conceptID: 'MASK', term: 'Maske', weighting: 2 }];
    for (const language of ['de', 'DE', 'de-DE', 'de_AT']) {
        const result = extractTermsFromText('Maske Masken', termList, { language });
        assert.equal(records(result, 'preferred')[0].count, 2, language);
    }
    for (const language of [undefined, null, '', 'en', 'fr-FR', 'deutsch', 'xx-XX', 42]) {
        const result = extractTermsFromText('Maske Masken', termList, { language });
        assert.equal(records(result, 'preferred')[0].count, 1, String(language));
    }
});

test('recognizes bounded German noun families beyond the evaluation vocabulary', () => {
    const cases = [
        ['Lehrling', 'Lehrlinge Lehrlingen Lehrlings Lehrlinges'],
        ['Platz', 'Plätze Plätzen Platzes'],
        ['Maske', 'Masken'],
        ['Messung', 'Messungen'],
        ['Einheit', 'Einheiten'],
        ['Filter', 'Filtern Filters'],
        ['Kabel', 'Kabeln Kabels']
    ];

    for (const [term, text] of cases) {
        const result = extractTermsFromText(text, [
            { conceptID: term, term, weighting: 2 }
        ], { language: 'de-DE' });
        const record = recordsWithOccurrences(result, 'preferred')[0];
        assert.equal(record?.count, text.split(' ').length, term);
        assert.deepEqual(record.occurrences.map(({ start, end }) => text.slice(start, end)).sort(),
            text.split(' ').sort());
    }
});

test('does not infer endings for codes, abbreviations, lowercase or unsupported base forms', () => {
    const cases = [
        ['Hz', 'Hze Hzen Hzes'],
        ['MHz', 'MHze MHzen MHzes'],
        ['PILZ', 'PILZE PILZEN PILZES'],
        ['X2-Maske', 'X2-Masken'],
        ['CodeZ', 'CodeZe CodeZen'],
        ['maske', 'masken'],
        ['Ventil', 'Ventile Ventilen Ventils'],
        ['Spiel', 'Spieln Spiels'],
        ['Tier', 'Tiern Tiers']
    ];

    for (const [term, text] of cases) {
        const result = extractTermsFromText(`${term}; ${text}`, [
            { conceptID: term, term, weighting: 2 }
        ], { language: 'de' });
        assert.equal(records(result, 'preferred')[0]?.count, 1, term);
    }
});

test('keeps the longest inflected multiword term without matching word fragments', () => {
    const text = 'Wir prüfen optische Masken. Masken liegen neben dem Maskenhalter.';
    const result = extractTermsFromText(text, [
        { conceptID: 'MASK', term: 'Maske', weighting: 1 },
        { conceptID: 'OPTICAL-MASK', term: 'optische Maske', weighting: 2 }
    ], { language: 'de' });

    assert.deepEqual(records(result, 'preferred'), [{
        count: 1, conceptID: 'OPTICAL-MASK', originalTerm: 'optische Maske'
    }]);
    assert.deepEqual(records(result, 'alternative'), [{
        count: 1, conceptID: 'MASK', originalTerm: 'Maske'
    }]);
    assert.equal(createTermContexts(text, recordsWithOccurrences(result, 'preferred')[0].occurrences)[0].match,
        'optische Masken');
});

test('does not change preceding adjectives or invent arbitrary suffix and compound matches', () => {
    const result = extractTermsFromText('optischen Masken Maskenhalter Maskeabc', [
        { conceptID: 'OPTICAL-MASK', term: 'optische Maske', weighting: 2 }
    ], { language: 'de' });

    assert.deepEqual(result, { preferred: {}, alternative: {}, rejected: {} });
});

test('preserves the rating and identity of an explicitly registered form over an inferred one', () => {
    const result = extractTermsFromText('Sitze', [
        { conceptID: 'SEAT', term: 'Sitz', weighting: 2 },
        { conceptID: 'SEAT', term: 'Sitze', weighting: 0 },
        { conceptID: 'OTHER-CONCEPT', term: 'Sitze', weighting: 1 }
    ], { language: 'de' });

    assert.deepEqual(records(result, 'preferred'), []);
    assert.deepEqual(records(result, 'rejected'), [{
        count: 1, conceptID: 'SEAT', originalTerm: 'Sitze'
    }]);
    assert.deepEqual(records(result, 'alternative'), [{
        count: 1, conceptID: 'OTHER-CONCEPT', originalTerm: 'Sitze'
    }]);
});

test('does not guess when different base designations generate the same unregistered form', () => {
    const result = extractTermsFromText('Sitzen', [
        { conceptID: 'SEAT', term: 'Sitz', weighting: 2 },
        { conceptID: 'SEAT', term: 'Sitze', weighting: 0 }
    ], { language: 'de' });

    assert.deepEqual(result, { preferred: {}, alternative: {}, rejected: {} });
});

test('retains existing concept ambiguity when the same base designation is inflected', () => {
    const result = extractTermsFromText('Leitern', [
        { conceptID: 'LADDER', term: 'Leiter', weighting: 2 },
        { conceptID: 'LEADER', term: 'Leiter', weighting: 2 },
        { conceptID: 'LADDER', term: 'Leiter', weighting: 2 }
    ], { language: 'de' });

    assert.deepEqual(records(result, 'preferred'), [
        { count: 1, conceptID: 'LADDER', originalTerm: 'Leiter' },
        { count: 1, conceptID: 'LEADER', originalTerm: 'Leiter' }
    ]);
});

test('preserves exact original offsets with whitespace, emoji and decomposed combining accents', () => {
    const text = ' \n😀 Kra\u0308uterseitlinge, Kra\u0308uterseitling und Cafe\u0301. \n';
    const result = extractTermsFromText(text, [
        { conceptID: 'FUNGUS', term: 'Kräuterseitling', weighting: 2 },
        { conceptID: 'CAFE', term: 'Café', weighting: 1 }
    ], { language: 'de' });
    const occurrences = recordsWithOccurrences(result, 'preferred')[0].occurrences;

    assert.deepEqual(createTermContexts(text, occurrences).map(context => context.match), [
        'Kra\u0308uterseitlinge', 'Kra\u0308uterseitling'
    ]);
    assert.equal(occurrences[0].start, text.indexOf('Kra'));
    const cafe = recordsWithOccurrences(result, 'alternative')[0].occurrences[0];
    assert.equal(text.slice(cafe.start, cafe.end), 'Cafe\u0301');
    assert.equal(cafe.end, text.indexOf('.'));
});

test('keeps empty and null inputs safe and accepts null options without enabling inference', () => {
    const empty = { preferred: {}, alternative: {}, rejected: {} };
    assert.deepEqual(extractTermsFromText(null, [], null), empty);
    assert.deepEqual(extractTermsFromText('Maske', null, { language: 'de' }), empty);
    assert.deepEqual(extractTermsFromText(' \n ', [{ term: 'Maske', weighting: 2 }]), empty);
    const result = extractTermsFromText('Maske Masken', [
        null, {}, { conceptID: 'MASK', term: 'Maske', weighting: 2 }
    ], null);
    assert.equal(records(result, 'preferred')[0].count, 1);
});
