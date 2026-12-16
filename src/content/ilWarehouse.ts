/* BADM 554 Illinois economic activity warehouse: verified outputs copied from the team repository
   (shared/priority_industries.csv, shared/industry_growth_signals.csv, README verification summary).
   Every value here is traced in CONTENT_SOURCES.md. */

/** The 14 sectors with positive BDS net job creation and positive QCEW employment growth, Illinois, 2023,
 *  ranked by absolute QCEW employment change. `missing` = one of the five sectors absent from the original Module 6 CSV export. */
export const qualifying: { naics: string; label: string; qcewChange: number; qcewPct: number; bdsNet: number; missing?: boolean }[] = [
  { naics: '62', label: 'Health care and social assistance', qcewChange: 34731, qcewPct: 4.5, bdsNet: 15159, missing: true },
  { naics: '72', label: 'Accommodation and food services', qcewChange: 21154, qcewPct: 4.4, bdsNet: 32405, missing: true },
  { naics: '31-33', label: 'Manufacturing', qcewChange: 7173, qcewPct: 1.3, bdsNet: 10901 },
  { naics: '71', label: 'Arts, entertainment and recreation', qcewChange: 7025, qcewPct: 8.3, bdsNet: 8788, missing: true },
  { naics: '42', label: 'Wholesale trade', qcewChange: 6223, qcewPct: 2.1, bdsNet: 8167 },
  { naics: '81', label: 'Other services', qcewChange: 5547, qcewPct: 2.8, bdsNet: 5763, missing: true },
  { naics: '23', label: 'Construction', qcewChange: 5348, qcewPct: 2.3, bdsNet: 8906 },
  { naics: '48-49', label: 'Transportation and warehousing', qcewChange: 3735, qcewPct: 1.2, bdsNet: 2761 },
  { naics: '61', label: 'Educational services', qcewChange: 2968, qcewPct: 2.1, bdsNet: 2973, missing: true },
  { naics: '54', label: 'Professional, scientific and technical services', qcewChange: 2465, qcewPct: 0.6, bdsNet: 7348 },
  { naics: '52', label: 'Finance and insurance', qcewChange: 894, qcewPct: 0.3, bdsNet: 17032 },
  { naics: '53', label: 'Real estate and rental and leasing', qcewChange: 486, qcewPct: 0.6, bdsNet: 1583 },
  { naics: '11', label: 'Agriculture, forestry, fishing and hunting', qcewChange: 462, qcewPct: 2.4, bdsNet: 76 },
  { naics: '21', label: 'Mining, quarrying, and oil and gas extraction', qcewChange: 298, qcewPct: 4.3, bdsNet: 342 },
]

export const sensitivity = [
  ['Absolute QCEW employment change (chosen)', 'Health care, +34,731', 'Accommodation and food, +21,154'],
  ['QCEW percentage employment growth', 'Arts and recreation, 8.3%', 'Health care, 4.5%'],
  ['BDS net job creation', 'Accommodation and food, 32,405', 'Finance and insurance, 17,032'],
]

export const verification = [
  ['Independent checks passed', '110 of 110'],
  ['Derived calculations recomputed', '95, zero errors'],
  ['Prepared source-to-fact values compared', '361, zero mismatches'],
  ['Warehouse-to-CSV values compared', '513, zero mismatches'],
  ['Required synthetic edge-case tests', '5 of 5 passed'],
  ['BDS identity: net = creation − destruction', '19 of 19 sectors'],
  ['Duplicate keys / orphan dimension rows', '0 / 0'],
]

export const manufacturingEmployment = [
  ['BDS (Census)', '544,101'],
  ['QCEW (BLS)', '578,638'],
  ['ABS (Census)', '539,050'],
]
