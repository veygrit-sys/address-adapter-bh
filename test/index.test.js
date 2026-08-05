import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getAddressFieldGuidance,
  loadDefaultIndex,
  normaliseAddressNumber,
  parseBahrainOpenDataRows,
  searchAdministrativeAreaCandidates,
  searchPostalZoneCandidates,
} from '../src/index.js';

test('loads four governorates and twelve scoped public-postal-mailbox zones', () => {
  const index = loadDefaultIndex();
  const [governorate] = searchAdministrativeAreaCandidates(index, 'Capital');
  const [zone] = searchPostalZoneCandidates(index, 'Manama');

  assert.equal(index.records.length, 16);
  assert.equal(governorate.administrativeArea, 'Capital');
  assert.equal(governorate.administrativeAreaLocal, 'العاصمة');
  assert.equal(zone.locality, 'Manama');
  assert.equal(zone.localityLocal, 'المنامة');
  assert.equal(zone.postalCode, null);
  assert.equal(zone.manualReviewRequired, true);
  assert.equal(zone.sourceLicense, 'Bahrain Government Open Data License 1.0');
  assert.match(zone.limitations[0], /not a complete locality/i);
});

test('searches official candidates in English and Arabic without inventing block mappings', () => {
  const index = loadDefaultIndex();
  const english = searchAdministrativeAreaCandidates(index, 'northern');
  const arabic = searchPostalZoneCandidates(index, 'المحرق');

  assert.equal(english[0].administrativeArea, 'Northern');
  assert.equal(arabic[0].locality, 'Muharraq');
  assert.equal(Object.hasOwn(arabic[0], 'blockNumber'), false);
  assert.equal(Object.hasOwn(arabic[0], 'roadNumber'), false);
});

test('normalises regional digits but keeps address references candidate-only', () => {
  assert.equal(normaliseAddressNumber('٨٤٠'), '840');
  assert.equal(normaliseAddressNumber('۴۰۲۵'), '4025');
  assert.equal(normaliseAddressNumber('12A'), null);

  const guidance = getAddressFieldGuidance();
  assert.deepEqual(guidance.structuredFields, ['buildingNumber', 'roadNumber', 'blockNumber', 'locality']);
  assert.equal(guidance.postalCodeSupport, 'not-modeled-by-this-adapter');
  assert.equal(guidance.manualReviewRequired, true);

  const malformed = parseBahrainOpenDataRows('candidateType\tnameEnglish\tnameArabic\tsourceDataset\treferenceYear\tobservedAt\nother\tX\tس\tunknown\t2024\t2026-08-05');
  assert.equal(malformed.records.length, 0);
});
