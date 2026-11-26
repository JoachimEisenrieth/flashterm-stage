import { config } from '../../demo-settings.js';
import { createFileMakerTerminologyRepository } from '../repositories/filemaker-terminology-repository.js';
import { createStageTerminologyRepository } from '../repositories/stage-terminology-repository.js';
import { createPublishedTerminologyRepository } from '../repositories/published-terminology-repository.js';
import {
    resolvePublishedTermbaseConfig,
    usesPublishedTerminology
} from './terminology-source.js';

let initializeSource = async () => {};
let terminologyRepository;
const effectiveTerminologyConfig = resolvePublishedTermbaseConfig(
    config,
    globalThis.location?.search ?? ''
);

if (effectiveTerminologyConfig.dataSource === 'snapshot') {
    terminologyRepository = createPublishedTerminologyRepository({
        async loadPublication() {
            const response = await fetch(effectiveTerminologyConfig.publicationPath);
            if (!response.ok) throw new Error(`Demo publication unavailable: HTTP ${response.status}`);
            const publication = await response.json();
            if (publication.publication.id !== effectiveTerminologyConfig.publicationId
                || publication.publication.termbaseId !== effectiveTerminologyConfig.termbaseId) {
                throw new Error('Demo publication does not match its configuration.');
            }
            return publication;
        }
    });
} else if (usesPublishedTerminology(effectiveTerminologyConfig)) {
    terminologyRepository = createStageTerminologyRepository({
        termbaseId: effectiveTerminologyConfig.termbaseId,
        apiBasePath: effectiveTerminologyConfig.apiBasePath
    });
} else {
    const {
        fetchAvailableLanguages,
        getFileMakerConceptDetails,
        getFileMakerTerms,
        loginToFileMaker
    } = await import('../../filemaker-api.js');
    terminologyRepository = createFileMakerTerminologyRepository({
        fetchLanguages: fetchAvailableLanguages,
        fetchTerms: getFileMakerTerms,
        fetchConcept: conceptId => getFileMakerConceptDetails(config, conceptId)
    });
    initializeSource = loginToFileMaker;
}

export { effectiveTerminologyConfig, terminologyRepository };

export async function getAvailableTermbases() {
    if (effectiveTerminologyConfig.dataSource === 'snapshot') {
        const publication = await terminologyRepository.getPublicationMetadata();
        return [{ id: publication.termbaseId, name: publication.name }];
    }
    if (!usesPublishedTerminology(effectiveTerminologyConfig)) {
        return [];
    }
    return terminologyRepository.getTermbases();
}

export async function initializeTerminologySource() {
    await initializeSource();
}
