import { getImageBasePath } from './image-path.js';

export function usesPublishedTerminology(config) {
    return config?.dataSource === 'published' || config?.dataSource === 'snapshot';
}

export function resolvePublishedTermbaseConfig(config, search = '') {
    if (!usesPublishedTerminology(config)) {
        return config;
    }

    const requestedTermbaseId = config.dataSource === 'snapshot'
        ? '' : new URLSearchParams(search).get('termbase')?.trim();
    const termbaseId = requestedTermbaseId || config.termbaseId;
    const initialTargetLanguage = config.initialTargetLanguages?.[termbaseId]
        ?? config.initialTargetLanguage;
    const resolvedConfig = {
        ...config,
        termbaseId
    };
    return initialTargetLanguage === undefined
        ? resolvedConfig
        : { ...resolvedConfig, initialTargetLanguage };
}

export function getTermbaseSelectionUrl(currentUrl, termbaseId) {
    const url = new URL(currentUrl);
    url.searchParams.set('termbase', termbaseId);
    url.searchParams.delete('source');
    url.searchParams.delete('target');
    return url.toString();
}

export function getInitialLanguageSelection(config, search = '') {
    const params = new URLSearchParams(search);
    return {
        source: params.get('source') || config?.initialSourceLanguage || '',
        target: params.get('target') || config?.initialTargetLanguage || ''
    };
}

export function getTerminologyCacheKey(config) {
    if (usesPublishedTerminology(config)) {
        const termbaseId = typeof config?.termbaseId === 'string'
            ? config.termbaseId.trim()
            : '';
        const publicationId = typeof config?.publicationId === 'string'
            ? config.publicationId.trim()
            : '';
        const termbaseKey = termbaseId
            ? `languageData:termbase:${termbaseId}`
            : 'languageData:termbase';
        if (config.dataSource === 'snapshot' && config.snapshotHash) {
            return `${termbaseKey}:publication:${publicationId}:snapshot:${config.snapshotHash}`;
        }
        return publicationId
            ? `${termbaseKey}:publication:${publicationId}`
            : termbaseKey;
    }

    const databaseName = typeof config?.database === 'string' ? config.database.trim() : '';
    return databaseName ? `languageData:${databaseName}` : 'languageData';
}

export function getTerminologyImageBasePath(config, fallbackOrigin = '') {
    if (config?.dataSource === 'snapshot') {
        return new URL(config.assetBasePath, fallbackOrigin).toString();
    }
    if (usesPublishedTerminology(config)) {
        const termbaseId = typeof config?.termbaseId === 'string'
            ? config.termbaseId.trim()
            : '';
        if (!termbaseId || !fallbackOrigin) {
            return '';
        }
        return new URL(
            `${config.apiBasePath ?? '/api'}/termbases/${encodeURIComponent(termbaseId)}/assets/`,
            fallbackOrigin
        ).toString();
    }

    return getImageBasePath(config?.server, config?.database, fallbackOrigin);
}
