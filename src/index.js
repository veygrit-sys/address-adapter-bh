import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const RETRIEVED_AT = '2026-08-05T00:00:00.000Z';
const SOURCE_METADATA = Object.freeze({
  '02-area-by-governorate-2023': Object.freeze({
    source: 'https://www.data.gov.bh/explore/dataset/02-area-by-governorate-2023/',
    attribution: 'Survey and Land Registration Bureau via Bahrain Open Data Portal',
  }),
  '17-public-postal-mailboxes-by-zone': Object.freeze({
    source: 'https://www.data.gov.bh/explore/dataset/17-public-postal-mailboxes-by-zone/',
    attribution: 'Ministry of Transportation and Telecommunications / Bahrain Post via Bahrain Open Data Portal',
  }),
});

function normaliseQuery(value) {
  return String(value ?? '')
    .normalize('NFC')
    .toLocaleLowerCase(['ar-BH', 'en'])
    .trim();
}

function makeCandidate(record) {
  const metadata = SOURCE_METADATA[record.sourceDataset];
  const isGovernorate = record.candidateType === 'governorate';
  return {
    countryCode: 'BH',
    candidateType: record.candidateType,
    administrativeArea: isGovernorate ? record.nameEnglish : null,
    administrativeAreaLocal: isGovernorate ? record.nameArabic : null,
    locality: isGovernorate ? null : record.nameEnglish,
    localityLocal: isGovernorate ? null : record.nameArabic,
    postalCode: null,
    source: metadata.source,
    sourceLicense: 'Bahrain Government Open Data License 1.0',
    attribution: metadata.attribution,
    sourceReferenceYear: record.referenceYear,
    observedAt: record.observedAt,
    retrievedAt: RETRIEVED_AT,
    confidence: 'official-open-data-candidate',
    manualReviewRequired: true,
    limitations: isGovernorate
      ? [
          'Administrative-area candidate only; this does not verify a locality, block, road, building, recipient, or delivery eligibility.',
          'Confirm the current governorate and the full Bahrain address with the user before use.',
        ]
      : [
          'This is a public-postal-mailbox reporting zone from reference year 2021, not a complete locality or postal-code register.',
          'Do not infer a block, road, building, recipient, or delivery eligibility from this candidate.',
        ],
  };
}

export function parseBahrainOpenDataRows(text) {
  if (typeof text !== 'string') throw new TypeError('text must be a UTF-8 string');
  const records = [];
  const seen = new Set();

  for (const [lineNumber, line] of text.split(/\r?\n/u).entries()) {
    if (!line.trim() || lineNumber === 0) continue;
    const [candidateType, nameEnglish, nameArabic, sourceDataset, referenceYear, observedAt] = line.split('\t');
    if (!['governorate', 'public-postal-mailbox-zone'].includes(candidateType)) continue;
    if (!nameEnglish?.trim() || !nameArabic?.trim() || !SOURCE_METADATA[sourceDataset]) continue;
    if (!/^\d{4}$/u.test(referenceYear) || Number.isNaN(Date.parse(observedAt))) continue;
    const record = Object.freeze({
      candidateType,
      nameEnglish: nameEnglish.trim(),
      nameArabic: nameArabic.trim(),
      sourceDataset,
      referenceYear,
      observedAt: new Date(observedAt).toISOString(),
    });
    const key = JSON.stringify(record);
    if (!seen.has(key)) {
      seen.add(key);
      records.push(record);
    }
  }

  return Object.freeze({ countryCode: 'BH', records: Object.freeze(records) });
}

export function loadDefaultIndex() {
  const filePath = fileURLToPath(new URL('../data/bahrain-open-data-admin-zones-2026-08-05.tsv', import.meta.url));
  return parseBahrainOpenDataRows(readFileSync(filePath, 'utf8'));
}

function searchCandidates(index, query, candidateType, limit) {
  if (!index || index.countryCode !== 'BH') return [];
  const needle = normaliseQuery(query);
  if (!needle) return [];
  const safeLimit = Number.isInteger(limit) ? Math.min(Math.max(limit, 1), 50) : 10;
  return index.records
    .filter((record) => record.candidateType === candidateType)
    .filter((record) => [record.nameEnglish, record.nameArabic]
      .some((value) => normaliseQuery(value).includes(needle)))
    .slice(0, safeLimit)
    .map(makeCandidate);
}

export function searchAdministrativeAreaCandidates(index, query, { limit = 10 } = {}) {
  return searchCandidates(index, query, 'governorate', limit);
}

export function searchPostalZoneCandidates(index, query, { limit = 10 } = {}) {
  return searchCandidates(index, query, 'public-postal-mailbox-zone', limit);
}

/** Normalises ASCII, Arabic-Indic, or Eastern Arabic-Indic address reference digits. */
export function normaliseAddressNumber(value) {
  const arabicIndic = '٠١٢٣٤٥٦٧٨٩';
  const easternArabicIndic = '۰۱۲۳۴۵۶۷۸۹';
  const normalised = String(value ?? '')
    .trim()
    .replace(/[٠-٩]/gu, (digit) => String(arabicIndic.indexOf(digit)))
    .replace(/[۰-۹]/gu, (digit) => String(easternArabicIndic.indexOf(digit)));
  return /^\d+$/u.test(normalised) ? normalised : null;
}

export function getAddressFieldGuidance() {
  return Object.freeze({
    countryCode: 'BH',
    structuredFields: Object.freeze(['buildingNumber', 'roadNumber', 'blockNumber', 'locality']),
    poBoxIsSeparate: true,
    postalCodeSupport: 'not-modeled-by-this-adapter',
    source: 'https://www.iga.gov.bh/en/category/contact',
    observedAt: RETRIEVED_AT,
    confidence: 'official-format-example',
    manualReviewRequired: true,
    limitation: 'Field guidance does not verify that any building, road, block, P.O. Box, recipient, or delivery route exists.',
  });
}
