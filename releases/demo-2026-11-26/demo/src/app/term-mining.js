const CATEGORY_BY_WEIGHTING = new Map([
    [2, 'preferred'],
    [1, 'alternative'],
    [0, 'rejected']
]);

const WORD_CHARACTER = String.raw`\p{L}\p{M}\p{N}_`;

function normalizeForMatching(value) {
    return value.normalize('NFD').replace(/\p{M}/gu, '');
}

function normalizeTextWithOffsets(value) {
    let normalizedText = '';
    const startOffsets = [];
    const endOffsets = [];
    let originalOffset = 0;

    for (const character of value) {
        const normalizedCharacter = normalizeForMatching(character);
        normalizedText += normalizedCharacter;
        // A decomposed accent belongs to the preceding original character even
        // though matching deliberately ignores it. Keep it inside the highlight.
        if (normalizedCharacter === '' && endOffsets.length > 0) {
            endOffsets[endOffsets.length - 1] = originalOffset + character.length;
        }
        for (let index = 0; index < normalizedCharacter.length; index += 1) {
            startOffsets.push(originalOffset);
            endOffsets.push(originalOffset + character.length);
        }
        originalOffset += character.length;
    }

    return { normalizedText, startOffsets, endOffsets };
}

function escapeRegularExpression(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function createTermPattern(term) {
    return new RegExp(
        `(?<![${WORD_CHARACTER}])${escapeRegularExpression(term)}(?![${WORD_CHARACTER}])`,
        'giu'
    );
}

function createGermanInflections(term) {
    // The publication has no grammatical metadata. Limit inference to a few
    // additive noun endings, with a capitalized, non-code final noun. Earlier
    // words are unchanged: this is not full morphology or adjective agreement.
    if (/[\p{N}_]/u.test(term)) return [];
    const finalNoun = term.match(/(?:^|[\s-])([A-ZÄÖÜ][a-zäöüß]{3,})$/u)?.[1];
    if (!finalNoun) return [];

    let endings = [];
    if (/ling$/u.test(finalNoun)) {
        endings = ['e', 'en', 's', 'es'];
    } else if (/z$/u.test(finalNoun)) {
        endings = ['e', 'en', 'es'];
    } else if (/e$/u.test(finalNoun)) {
        endings = ['n'];
    } else if (/(?:ung|heit|keit|schaft|ion|tät)$/u.test(finalNoun)) {
        endings = ['en'];
    } else if (/[bcdfghjklmnpqrstvwxyzß](?:er|el)$/u.test(finalNoun)) {
        endings = ['n', 's'];
    }

    return endings.map(ending => term + ending);
}

function createTermForms(termGroups, language) {
    const forms = new Map(termGroups.map(group => [
        group.normalizedTerm.toLocaleLowerCase(),
        { normalizedForm: group.normalizedTerm, group }
    ]));
    if (typeof language !== 'string' || language.split(/[-_]/u)[0].toLowerCase() !== 'de') {
        return [...forms.values()];
    }

    const inferredForms = new Map();
    termGroups.forEach(group => {
        group.records.forEach(record => {
            createGermanInflections(record.originalTerm).forEach(form => {
                const normalizedForm = normalizeForMatching(form);
                const key = normalizedForm.toLocaleLowerCase();
                // An explicitly registered form has its own meaning and rating.
                if (forms.has(key)) return;
                const inferred = inferredForms.get(key) ?? { normalizedForm, groups: new Set() };
                inferred.groups.add(group);
                inferredForms.set(key, inferred);
            });
        });
    });

    inferredForms.forEach(({ normalizedForm, groups }, key) => {
        // Different base designations can generate the same spelling. Without
        // grammar/context we cannot select one or count the same span twice.
        if (groups.size === 1) {
            forms.set(key, { normalizedForm, group: [...groups][0] });
        }
    });
    return [...forms.values()];
}

function createTermGroups(termList, onInvalidWeighting) {
    const groups = new Map();

    termList.forEach(record => {
        if (!record || typeof record.term !== 'string' || record.term.trim() === '') {
            return;
        }

        const category = CATEGORY_BY_WEIGHTING.get(record.weighting);
        if (!category) {
            onInvalidWeighting(record);
            return;
        }

        const normalizedTerm = normalizeForMatching(record.term.trim());
        const groupKey = normalizedTerm.toLocaleLowerCase();
        const group = groups.get(groupKey) ?? {
            normalizedTerm,
            records: [],
            recordKeys: new Set()
        };
        const recordKey = `${String(record.conceptID)}\u0000${record.weighting}`;

        if (!group.recordKeys.has(recordKey)) {
            group.recordKeys.add(recordKey);
            group.records.push({
                category,
                conceptID: record.conceptID,
                originalTerm: record.term.trim()
            });
        }
        groups.set(groupKey, group);
    });

    return [...groups.values()].sort((first, second) => (
        second.normalizedTerm.length - first.normalizedTerm.length
    ));
}

function selectLongestOccurrences(occurrences) {
    const selected = [];

    occurrences
        .sort((first, second) => (
            (second.end - second.start) - (first.end - first.start)
            || first.start - second.start
        ))
        .forEach(occurrence => {
            const isCoveredByLongerTerm = selected.some(selectedOccurrence => (
                selectedOccurrence.start <= occurrence.start
                && selectedOccurrence.end >= occurrence.end
                && selectedOccurrence.end - selectedOccurrence.start > occurrence.end - occurrence.start
            ));

            if (!isCoveredByLongerTerm) {
                selected.push(occurrence);
            }
        });

    return selected;
}

export function extractTermsFromText(text, termList, options = {}) {
    const foundTerms = { preferred: {}, alternative: {}, rejected: {} };
    if (typeof text !== 'string' || !Array.isArray(termList) || text.trim() === '') {
        return foundTerms;
    }

    const onInvalidWeighting = typeof options?.onInvalidWeighting === 'function'
        ? options.onInvalidWeighting : () => {};
    const { normalizedText, startOffsets, endOffsets } = normalizeTextWithOffsets(text);
    const termGroups = createTermGroups(termList, onInvalidWeighting);
    const occurrences = [];

    createTermForms(termGroups, options?.language).forEach(({ normalizedForm, group }) => {
        const pattern = createTermPattern(normalizedForm);
        let match;

        while ((match = pattern.exec(normalizedText)) !== null) {
            occurrences.push({
                start: match.index,
                end: match.index + match[0].length,
                originalStart: startOffsets[match.index],
                originalEnd: endOffsets[match.index + match[0].length - 1],
                group
            });
        }
    });

    selectLongestOccurrences(occurrences).forEach(({ group, originalStart, originalEnd }) => {
        group.records.forEach(record => {
            const resultKey = `${group.normalizedTerm.toLocaleLowerCase()}\u0000${String(record.conceptID)}\u0000${record.category}`;
            const existingResult = foundTerms[record.category][resultKey];

            if (existingResult) {
                existingResult.count += 1;
                existingResult.occurrences.push({ start: originalStart, end: originalEnd });
                return;
            }

            foundTerms[record.category][resultKey] = {
                count: 1,
                conceptID: record.conceptID,
                originalTerm: record.originalTerm,
                occurrences: [{ start: originalStart, end: originalEnd }]
            };
        });
    });

    return foundTerms;
}

// Shared Inspector grouping for the table and exports. Retain the language
// variants for preferred designations, counting each text position just once.
export function groupInspectorMatches(foundTerms) {
    return Object.fromEntries(Object.entries(foundTerms).map(([category, terms]) => {
        const groups = new Map();
        for (const term of Object.values(terms)) {
            // Capitalization may differ between languages (Spore / spore).
            // Accents are part of the spelling and must not be discarded here.
            const key = JSON.stringify([term.originalTerm.normalize('NFC').toLowerCase(), String(term.conceptID)]);
            const group = groups.get(key) ?? { ...term, variants: [], occurrences: [] };
            group.variants.push(term);
            group.occurrences.push(...term.occurrences);
            groups.set(key, group);
        }
        for (const group of groups.values()) {
            group.occurrences = [...new Map(group.occurrences.map(occurrence => (
                [`${occurrence.start}:${occurrence.end}`, occurrence]
            ))).values()].sort((a, b) => a.start - b.start || a.end - b.end);
            group.count = group.occurrences.length;
        }
        return [category, Object.fromEntries(groups)];
    }));
}

export function createTermContexts(text, occurrences, contextRadius = 64) {
    if (typeof text !== 'string' || !Array.isArray(occurrences)) return [];

    const radius = Number.isInteger(contextRadius) && contextRadius >= 0 ? contextRadius : 64;
    const uniqueOccurrences = new Map();
    occurrences.forEach(occurrence => {
        const start = occurrence?.start;
        const end = occurrence?.end;
        if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end <= start || end > text.length) {
            return;
        }
        uniqueOccurrences.set(`${start}:${end}`, { start, end });
    });

    return [...uniqueOccurrences.values()]
        .sort((first, second) => first.start - second.start)
        .map(({ start, end }) => {
            let contextStart = Math.max(0, start - radius);
            let contextEnd = Math.min(text.length, end + radius);

            if (contextStart > 0) {
                const nextWhitespace = text.slice(contextStart, start).search(/\s/u);
                contextStart = nextWhitespace >= 0 ? contextStart + nextWhitespace + 1 : start;
            }
            if (contextEnd < text.length) {
                const precedingText = text.slice(end, contextEnd);
                const lastWhitespace = precedingText.search(/\s+\S*$/u);
                contextEnd = lastWhitespace >= 0 ? end + lastWhitespace : end;
            }

            return {
                before: `${contextStart > 0 ? '…' : ''}${text.slice(contextStart, start)}`,
                match: text.slice(start, end),
                after: `${text.slice(end, contextEnd)}${contextEnd < text.length ? '…' : ''}`
            };
        });
}
