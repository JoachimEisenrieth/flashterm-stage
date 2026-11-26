function normalizeSearchText(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function getMatchRank(term, query, mode) {
    if (term === query) return 0;
    if (term.startsWith(query)) return 1;
    if (mode === 'contains' && term.includes(query)) return 2;
    return null;
}

/**
 * Rank matching designations by exact, prefix, then contained matches.
 *
 * Designations belonging to one concept stay together. A concept's best match
 * determines its position; matching synonyms within it use the same ranking.
 * Ties retain source order. Unmatched synonyms are not added to the suggestions.
 * The input and its records are left unchanged, including terminology ratings.
 */
export function rankTermSuggestions(terms, query, { mode = 'contains' } = {}) {
    const normalizedQuery = normalizeSearchText(query.trim());
    if (!normalizedQuery) return [];

    const groups = new Map();
    terms.forEach((record, index) => {
        if (typeof record?.term !== 'string') return;
        const rank = getMatchRank(normalizeSearchText(record.term), normalizedQuery, mode);
        if (rank === null) return;

        // Missing concept IDs must not merge otherwise unrelated designations.
        const conceptID = record.conceptID;
        const groupKey = conceptID === undefined || conceptID === null || conceptID === ''
            ? Symbol()
            : String(conceptID);
        let group = groups.get(groupKey);
        if (!group) {
            group = { rank, index, matches: [] };
            groups.set(groupKey, group);
        }
        group.rank = Math.min(group.rank, rank);
        group.matches.push({ record, rank, index });
    });

    return [...groups.values()]
        .sort((first, second) => first.rank - second.rank || first.index - second.index)
        .flatMap(group => group.matches
            .sort((first, second) => first.rank - second.rank || first.index - second.index)
            .map(match => match.record));
}
