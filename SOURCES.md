# Source ledger

## Licence

The [Bahrain Government Open Data License 1.0](https://www.iga.gov.bh/Media/Publications/National%20Digital%20Policies/Bahrain%20Government%20Open%20Data%20License.pdf)
allows sharing, copying, distribution, adaptation, application integration, and
commercialization of applications using officially published open datasets. It requires
source and extraction-date attribution and requires transformations to be identified as
the user's work. Licence and portal terms were checked on 2026-08-05.

## Dataset records

| Field | Governorates | Public postal mailbox zones |
| --- | --- | --- |
| Jurisdiction | Bahrain (`BH`) | Bahrain (`BH`) |
| Source | [Area by Governorate](https://www.data.gov.bh/explore/dataset/02-area-by-governorate-2023/) | [Public Postal Mailboxes by Zone](https://www.data.gov.bh/explore/dataset/17-public-postal-mailboxes-by-zone/) |
| Publisher | Survey and Land Registration Bureau | Ministry of Transportation and Telecommunications / Bahrain Post |
| Dataset reference year selected | 2024 | 2021 |
| Portal data processed | 2025-12-24T05:28:33.744Z | 2023-08-17T04:37:11.840Z |
| Retrieved | 2026-08-05 | 2026-08-05 |
| API records response SHA-256 | `779f27e89bbc8789157c418b125ee534c1580a1f3301a92a8fa22f8276f909e6` | `f28ba18a88b2572e1c165891c92e22199c125a45c36b6715d9f4774710a90536` |

Included derivative: `data/bahrain-open-data-admin-zones-2026-08-05.tsv`

SHA-256: `98f5f120fc63e9471983236de25cddfb4b2e6e9e586274f7d13bdcdb3cd81553`

Transformation performed by Veygrit: select the newest reference year present in each
API response; retain only candidate type, English and Arabic name, dataset identifier,
reference year, and source observation time; omit measurements and mailbox counts.

## Limits

The four governorates are administrative-area candidates. The twelve postal-zone names
are historical reporting zones for public postal mailboxes, not an exhaustive list of
localities and not postal codes. Neither dataset maps a building, road, block, address
point, recipient, or delivery route. No such mapping is inferred by this package.

The official address-field examples used for non-data guidance are published by the
[Information & eGovernment Authority](https://www.iga.gov.bh/en/category/contact).
They demonstrate building, road, block, locality, and P.O. Box components but are not
copied into the package as address records.
