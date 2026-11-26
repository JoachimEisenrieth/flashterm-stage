// Editorial display labels from the source titles already recorded in the
// published termbase. Keys are exact destinations, never replacement URLs.
const entries = [
    ['https://gd.eppo.int/taxon/PLEUEY', 'EPPO: Kräuterseitling', 'EPPO: King oyster mushroom'],
    ['https://gd.eppo.int/taxon/PLEUOS', 'EPPO: Austernseitling', 'EPPO: Oyster mushroom'],
    ['https://gd.eppo.int/taxon/PHOLNA', 'EPPO: Pholiota microspora', 'EPPO: Pholiota microspora'],
    ['https://gd.eppo.int/taxon/HERIER', 'EPPO: Hericium erinaceus', 'EPPO: Hericium erinaceus'],
    ['https://smallfarms.cornell.edu/resources/mycology-101/', 'Cornell: Grundlagen der Pilzkunde', 'Cornell: Mycology basics'],
    ['https://smallfarms.cornell.edu/resources/indoor-production/', 'Cornell: Pilzzucht in Innenräumen', 'Cornell: Indoor mushroom production'],
    ['https://smallfarms.cornell.edu/resources/methods-of-commercial-mushroom-cultivation-in-the-northeastern-united-states/2-seven-stages-of-cultivation/', 'Cornell: Sieben Phasen der Pilzzucht', 'Cornell: Seven stages of cultivation'],
    ['https://smallfarms.cornell.edu/resources/methods-of-commercial-mushroom-cultivation-in-the-northeastern-united-states/4-four-methods-of-commercial-cultivation/', 'Cornell: Vier Anbaumethoden', 'Cornell: Four cultivation methods'],
    ['https://smallfarms.cornell.edu/2015/04/lions-mane/', 'Cornell: Igelstachelbart-Anbau', 'Cornell: Lion’s mane cultivation'],
    ['https://www.berlin.de/pflanzenschutzamt/_assets/stadtgruen/schadorganismen-in-berlin/holzzerstoerende-pilze/30-judasohr.pdf', 'Pflanzenschutzamt Berlin: Judasohr (PDF)', 'Berlin Plant Protection Office: Jelly ear (PDF)'],
    ['https://www.woodlandtrust.org.uk/trees-woods-and-wildlife/fungi-and-lichens/jelly-ear/', 'Woodland Trust: Judasohr', 'Woodland Trust: Jelly ear'],
    ['https://pmc.ncbi.nlm.nih.gov/articles/PMC8625027/', 'Studie: Vielfalt der Ohrlappenpilze (2021)', 'Study: Auricularia diversity (2021)'],
    ['https://sdw-sachsen.de/entdecken/aktivitaeten/pilzgarten-sdw-sachsen-1/austernseitling', 'SDW Sachsen: Austernseitling', 'SDW Saxony: Oyster mushroom'],
    ['https://www.bzfe.de/presse/pressemeldungen-archiv/der-edle-kalbfleischpilz', 'BZfE: Der edle Kalbfleischpilz', 'BZfE: The oyster mushroom'],
    ['https://www.gbif.org/taxon/6N53M', 'GBIF: Hypsizygus ulmarius', 'GBIF: Hypsizygus ulmarius'],
    ['https://www.gbif.org/taxon/6BS67', 'GBIF: Cyclocybe cylindracea', 'GBIF: Cyclocybe cylindracea'],
    ['https://www.ncbi.nlm.nih.gov/books/NBK26877/', 'Lehrbuch: Zellteilung und Zellwachstum', 'Textbook: Cell division and growth'],
    ['https://pmc.ncbi.nlm.nih.gov/articles/PMC11687463/', 'Fachartikel: Hyphenwachstum', 'Review: Hyphal growth'],
    ['https://www.usgs.gov/centers/national-minerals-information-center/vermiculite-statistics-and-information', 'USGS: Vermiculit', 'USGS: Vermiculite'],
    ['https://pubs.usgs.gov/of/2003/ofr-03-395/DESCRIPT/M/vermiculite_ws681.html', 'USGS: Vermiculit WS681', 'USGS: Vermiculite WS681'],
    ['https://www2.tulane.edu/~sanelson/eens212/amphiboles%26micas.pdf', 'Tulane: Schichtsilikate (PDF)', 'Tulane: Phyllosilicates (PDF)'],
    ['https://www.targetfeeds.com/premium-straw-pellets', 'Target Feeds: Strohpellets', 'Target Feeds: Straw pellets'],
    ['https://goldbook.iupac.org/terms/view/L03528/pdf', 'IUPAC: Lignine (PDF)', 'IUPAC: Lignins (PDF)'],
    ['https://goldbook.iupac.org/terms/view/V06643', 'IUPAC: Volumenanteil', 'IUPAC: Volume fraction'],
    ['https://goldbook.iupac.org/terms/view/A00296', 'IUPAC: Stoffmengenanteil', 'IUPAC: Amount fraction'],
    ['https://www.westlandmushrooms.com/en/our-products/gouden-fluweelpootje-golden-enoki/', 'Westland: Golden Enoki', 'Westland: Golden Enoki'],
    ['https://doi.org/10.3390/jof9030330', 'Liu et al.: Enoki-Sorten (2023)', 'Liu et al.: Enoki cultivars (2023)'],
    ['https://mdc.mo.gov/discover-nature/field-guide/bearded-tooth', 'Missouri Conservation: Igelstachelbart', 'Missouri Conservation: Bearded tooth'],
    ['https://mdc.mo.gov/discover-nature/field-guide/comb-tooth', 'Missouri Conservation: Ästiger Stachelbart', 'Missouri Conservation: Comb tooth'],
    ['https://botanik-bochum.de/web/pflanzenbilder_pilze/Pholiota_adiposa.htm', 'Botanischer Verein Bochum: Pholiota adiposa', 'Bochum Botanical Society: Pholiota adiposa'],
    ['https://linnet.geog.ubc.ca/Atlas/Atlas.aspx?sciname=Pholiota+adiposa', 'E-Flora BC: Pholiota adiposa', 'E-Flora BC: Pholiota adiposa'],
    ['https://cie.co.at/eilvterm/17-29-001', 'CIE: Beleuchtung', 'CIE: Lighting'],
    ['https://cie.co.at/eilvterm/17-21-060', 'CIE: Beleuchtungsstärke', 'CIE: Illuminance'],
    ['https://jcgm.bipm.org/vim/en/3.1.html', 'JCGM/BIPM: Messgerät', 'JCGM/BIPM: Measuring instrument'],
    ['https://www.bev.gv.at/Themen/Mess-und-Eichwesen/Messtechnische-Fachbereiche/Fotometrie/Beleuchtungsstaerke.html', 'BEV: Beleuchtungsstärke', 'BEV: Illuminance'],
    ['https://press.festo.com/en-gb/technologies-and-products-1/why-it-is-important-to-optimally-regulate-pressure-and-flow', 'Festo: Druck und Durchfluss regeln', 'Festo: Pressure and flow control'],
    ['https://tech.minebeamitsumi.com/en/faq/glossary/detail/open-loop.html', 'MinebeaMitsumi: Offene Steuerung', 'MinebeaMitsumi: Open-loop control'],
    ['https://www.epa.gov/indoor-air-quality-iaq/addressing-indoor-environmental-concerns-during-remodeling', 'US EPA: Raumluft und Lüftung', 'US EPA: Indoor air and ventilation'],
    ['https://www.epa.gov/indoor-air-quality-iaq/air-cleaners-and-air-filters-home', 'US EPA: Luftreiniger und Luftfilter', 'US EPA: Air cleaners and filters'],
    ['https://www.bipm.org/en/si-brochure-9', 'BIPM: SI-Broschüre', 'BIPM: SI brochure'],
    ['https://www.festo.com/de/de/e/loesungen/automatisierungstechnologien/controlled-pneumatics-id_1677430', 'Festo: Geregelte Pneumatik', 'Festo: Controlled pneumatics'],
    ['https://www.sigmaaldrich.com/US/en/products/analytical-chemistry/photometry-and-rapid-chemical-testing/ph-test-strips-paper-readers-and-accessories', 'Merck: pH-Testpapiere und Teststreifen', 'Merck: pH papers and test strips'],
    ['https://www.sigmaaldrich.com/deepweb/assets/sigmaaldrich/marketing/global/documents/426/512/wfa-digital-catalog-ca8212en-ms.pdf', 'Merck: MQuant-Katalog (PDF)', 'Merck: MQuant catalogue (PDF)'],
    ['https://www.mt.com/dam/Analytical/pH-LabMeters/me-library/pH-Guide_en.pdf', 'METTLER TOLEDO: pH-Leitfaden (PDF)', 'METTLER TOLEDO: pH guide (PDF)'],
    ['https://doi.org/10.1080/12298093.2018.1552648', 'Zhang et al.: Pilzbrut (2019)', 'Zhang et al.: Mushroom spawn (2019)'],
    ['https://pmc.ncbi.nlm.nih.gov/articles/PMC6450586/', 'Zhang et al.: Pilzbrut – Volltext', 'Zhang et al.: Mushroom spawn – full text'],
    ['https://extension.psu.edu/basic-procedures-for-agaricus-mushroom-growing', 'Penn State: Champignonanbau', 'Penn State: Button mushroom cultivation'],
    ['https://pmc.ncbi.nlm.nih.gov/articles/PMC3626950/', 'Zeng et al.: Substrate für Kräuterseitlinge', 'Zeng et al.: King oyster mushroom substrates'],
    ['https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-technical-guides/water-activity-aw-foods', 'FDA: Wasseraktivität in Lebensmitteln', 'FDA: Water activity in foods'],
    ['https://www.rotronic.com/de-de/humidity_measurement-feuchtemessung-mesure_de_l_humidite/parameter-water-activity-mr', 'Rotronic: Wasseraktivität', 'Rotronic: Water activity'],
    ['https://www.rotronic.com/pub/media/productattachments/files/r/o/rotronic_katalog_de_2020-v2_2.pdf', 'Rotronic: Gleichgewichtsfeuchte (PDF)', 'Rotronic: Equilibrium humidity (PDF)'],
    ['https://www.dcceew.gov.au/science-research/abrs/online-resources/glossaries/fungi', 'DCCEEW: Pilzkundliches Glossar', 'DCCEEW: Fungi glossary'],
    ['https://www.pflanzenforschung.de/de/pflanzenwissen/lexikon-a-z/fruchtkoerper-pilz', 'Pflanzenforschung.de: Fruchtkörper', 'Pflanzenforschung.de: Fruiting body'],
    ['https://ask.ifas.ufl.edu/publication/SS663', 'UF/IFAS: Pilzbrut herstellen', 'UF/IFAS: Preparing mushroom spawn'],
    ['https://ask.ifas.ufl.edu/publication/SS662', 'UF/IFAS: Austernpilzanbau', 'UF/IFAS: Oyster mushroom cultivation'],
    ['https://www.landwirtschaft.de/garten/selbst-anbauen/speisepilze-selbst-anbauen', 'BZL: Speisepilze selbst anbauen', 'BZL: Growing edible mushrooms'],
    ['https://substratbuch.ivg.org/substratbuch/ausgangsstoffe/organische-ausgangsstoffe/kokosprodukte', 'IVG: Kokosprodukte als Substrat', 'IVG: Coir substrate products'],
    ['https://journal.ipb.ac.id/index.php/hayati/article/view/40551', 'Purnomo et al.: Kokosfasersubstrat', 'Purnomo et al.: Coir growing medium'],
    ['https://de.wiktionary.org/wiki/Austernseitling', 'Wiktionary: Austernseitling', 'Wiktionary: Austernseitling'],
    ['https://www.duden.de/rechtschreibung/Austernseitling', 'Duden: Austernseitling', 'Duden: Austernseitling'],
    ['https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8870712/sporophore', 'OQLF: Sporophore', 'OQLF: Sporophore'],
    ['https://wnsinfo.fva-bw.de/arten/aestiger-stachelbart/', 'FVA: Ästiger Stachelbart', 'FVA: Comb tooth']
];
const labels = new Map(entries.map(([href, de, en]) => [href, { de, en }]));
export function sourceLabel(href, language) {
    return labels.get(href)?.[language?.split('-')[0]] || null;
}

function markNewTab(link, hint) {
    if (!link.classList.contains('demo-source-new-tab')) {
        link.dataset.demoSourceOriginalTitle = link.getAttribute('title') || '';
    }
    link.classList.add('demo-source-new-tab');
    link.target = '_blank';
    link.relList.add('noopener', 'noreferrer');
    link.title = [link.dataset.demoSourceOriginalTitle, hint.textContent].filter(Boolean).join(' · ');
    const descriptions = new Set((link.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
    descriptions.add(hint.id);
    link.setAttribute('aria-describedby', [...descriptions].join(' '));
}

export function labelSourceLinks(container, language) {
    // The action hint follows the interface language, independently of the
    // source label's content language. A shared description avoids visual noise.
    let hint = document.getElementById('demo-source-new-tab-hint');
    if (!hint) {
        hint = document.createElement('span');
        hint.id = 'demo-source-new-tab-hint';
        hint.className = 'visually-hidden';
        hint.textContent = document.documentElement.lang === 'en'
            ? 'Opens in a new tab' : 'Öffnet in einem neuen Tab';
        document.body.append(hint);
    }
    // Keep the demo open for every web source, including already named links.
    // Preserve destinations, authored titles and bibliographic text.
    for (const link of container.querySelectorAll('a[href]')) {
        const href = link.getAttribute('href');
        if (/^https?:\/\//i.test(href)) markNewTab(link, hint);
        const label = sourceLabel(href, language);
        if (!label || (!link.classList.contains('demo-source-link') && link.textContent.trim() !== href)) continue;
        if (link.textContent !== label) link.textContent = label;
        link.classList.add('demo-source-link');
    }
    // Source notes are plain text in the publication. Link only known sources;
    // leave punctuation outside the link and never guess an unknown destination.
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
        if (!walker.currentNode.parentElement.closest('a, script, style, code, pre') && /https?:\/\//.test(walker.currentNode.textContent)) nodes.push(walker.currentNode);
    }
    for (const node of nodes) {
        const content = node.textContent;
        const fragment = document.createDocumentFragment();
        let end = 0;
        for (const match of content.matchAll(/https?:\/\/[^\s<>"']+/g)) {
            const raw = match[0];
            const href = sourceLabel(raw, language) ? raw : raw.replace(/[)\]};,.!?]+$/, '');
            const label = sourceLabel(href, language);
            if (!label) continue;
            fragment.append(document.createTextNode(content.slice(end, match.index)));
            const link = document.createElement('a');
            link.className = 'demo-source-link';
            link.setAttribute('href', href);
            markNewTab(link, hint);
            link.textContent = label;
            fragment.append(link);
            end = match.index + href.length;
        }
        if (!end) continue;
        fragment.append(document.createTextNode(content.slice(end)));
        node.replaceWith(fragment);
    }
}
