# @veygrit/address-adapter-bh

Candidate-only bilingual governorate and public-postal-mailbox-zone lookup for Bahrain,
plus conservative normalization of numeric building, road, and block references.

This package intentionally does **not** label Bahrain block numbers as postal codes.
Official Bahrain address examples use building, road, block, locality, and optional
P.O. Box components. The included locality-like records are reporting zones for public
postal mailboxes, not a complete locality or address register.

## Safety boundary

- Every candidate has `manualReviewRequired: true` and source evidence.
- Postal-zone results are explicitly scoped to the official 2021 reporting dataset.
- No mapping from a block number to a locality or governorate is inferred.
- No building, road, address point, recipient, telephone, or other personal data is included.
- No network request is made by this package.

## Install and use

```bash
npm install @veygrit/address-adapter-bh
```

```js
import {
  loadDefaultIndex,
  searchAdministrativeAreaCandidates,
  searchPostalZoneCandidates,
} from '@veygrit/address-adapter-bh';

const index = loadDefaultIndex();
const governorates = searchAdministrativeAreaCandidates(index, 'Capital');
const postalZones = searchPostalZoneCandidates(index, 'المنامة');
// Display source and limitations, then require the user to confirm the address.
```

`normaliseAddressNumber(value)` converts ASCII, Arabic-Indic, and Eastern Arabic-Indic
digits to ASCII only when the complete value is numeric. It does not validate existence.

## Data and attribution

`data/bahrain-open-data-admin-zones-2026-08-05.tsv` is a transformed snapshot of two
official Bahrain Open Data Portal datasets. It contains the four 2024 governorate names
and the twelve 2021 public-postal-mailbox reporting zones in English and Arabic.

The data is used under the
[Bahrain Government Open Data License 1.0](https://www.iga.gov.bh/Media/Publications/National%20Digital%20Policies/Bahrain%20Government%20Open%20Data%20License.pdf).
Attribution, source timestamps, checksums, transformations, and limitations are recorded
in [SOURCES.md](./SOURCES.md). Code is MIT licensed; source-derived data remains subject
to the Bahrain licence.

## Development

```bash
npm test
```
