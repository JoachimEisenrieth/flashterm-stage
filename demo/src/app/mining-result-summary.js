const categories = ['rejected', 'alternative', 'preferred'];

// Pass the same records that the result table displays, after Inspector grouping.
// Different concepts or ratings may point to one text position. Count that
// position once in the overall summary while retaining every result entry.
export function createMiningResultSummary(displayedTerms, labels = {}) {
    const entries = categories.flatMap(category => Object.values(displayedTerms?.[category] ?? {}));
    const positions = new Set();
    let entryOccurrences = 0;

    for (const entry of entries) {
        const entryPositions = new Set();
        for (const { start, end } of entry.occurrences ?? []) {
            if (Number.isInteger(start) && Number.isInteger(end) && start >= 0 && end > start) {
                entryPositions.add(`${start}:${end}`);
            }
        }
        entryOccurrences += entryPositions.size;
        for (const position of entryPositions) positions.add(position);
    }

    const entryCount = entries.length;
    const occurrenceCount = positions.size;
    const entryLabel = (labels[entryCount === 1 ? 'result_entry_count_one' : 'result_entry_count_other']
        || (entryCount === 1 ? '{count} entry' : '{count} entries')).replace('{count}', entryCount);
    const occurrenceLabel = (labels[occurrenceCount === 1 ? 'occurrence_count_one' : 'occurrence_count_other']
        || (occurrenceCount === 1 ? '{count} occurrence' : '{count} occurrences')).replace('{count}', occurrenceCount);
    const note = entryOccurrences > occurrenceCount
        ? labels.result_shared_occurrence_hint || 'Several entries may refer to the same position in the text.'
        : '';

    return { entryCount, occurrenceCount, text: `${entryLabel} · ${occurrenceLabel}`, note };
}
