import { groupInspectorMatches } from './term-mining.js';

// Use the same grouping and category order as the Inspector table. Arrays keep
// each language explicitly paired with its preferred designation in JSON.
export function createInspectorExportRows(foundTerms, termsByLanguage) {
    const grouped = groupInspectorMatches(foundTerms);
    return ['rejected', 'alternative', 'preferred'].flatMap(category => (
        Object.values(grouped[category]).map(record => {
            const languages = [...new Set(record.variants.map(variant => variant.language))];
            return {
                conceptID: record.conceptID,
                term: record.originalTerm,
                category,
                count: record.count,
                languages,
                preferredDesignations: languages.map(language => {
                    const preferred = termsByLanguage[language]?.find(term => (
                        String(term.conceptID) === String(record.conceptID) && term.weighting === 2
                    ));
                    return { language, term: preferred?.term?.trim() || '' };
                })
            };
        })
    ));
}

// Excel and CSV share their localized columns and row values. Empty cells mean
// that the language did not match this row or has no preferred designation.
export function createInspectorExportTable(rows, { languageCodes, languageName, labels }) {
    const columns = [
        { key: 'term', label: labels.term, width: 30 },
        { key: 'rating', label: labels.rating, width: 18 },
        { key: 'count', label: labels.count, width: 10 },
        { key: 'languages', label: labels.languages, width: 28 },
        ...languageCodes.map(language => ({
            key: `preferred_${language}`,
            label: `${labels.preferredDesignation} (${languageName(language)})`,
            width: 36
        }))
    ];
    return {
        columns,
        rows: rows.map(row => ({
            term: row.term,
            rating: labels.categories[row.category] || row.category,
            count: row.count,
            languages: row.languages.map(languageName).join(' / '),
            ...Object.fromEntries(row.preferredDesignations.map(({ language, term }) => (
                [`preferred_${language}`, term]
            )))
        }))
    };
}
