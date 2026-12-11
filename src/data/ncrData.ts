import type {
  AarSubmission,
  FacebookPostEmbed,
  MemorandumCircular,
  PastoralAdvisory,
  SingleCarpetaSubmission,
} from '../types/chaplaincy';

export const ASSETS = {
  heroChapel: '/src/assets/images/hero_chapel_command_1797006091994.jpg',
  sealBjmp: '/src/assets/images/seal_bjmp_command_1797006092000.jpg',
  sealRcs: '/src/assets/images/seal_rcs_chaplaincy_1797006093307.jpg',
  advisoryFormation: '/src/assets/images/advisory_values_formation_1797006093151.jpg',
} as const;

export const NCR_JAIL_UNITS: readonly string[] = [
  'Caloocan City Jail - Male Dormitory',
  'Caloocan City Jail - Female Dormitory',
  'Las Piñas City Jail - Male Dormitory',
  'Las Piñas City Jail - Female Dormitory',
  'Makati City Jail - Male Dormitory',
  'Makati City Jail - Female Dormitory',
  'Malabon City Jail - Male Dormitory',
  'Malabon City Jail - Female Dormitory',
  'Mandaluyong City Jail - Male Dormitory',
  'Mandaluyong City Jail - Female Dormitory',
  'Manila City Jail - Male Dormitory',
  'Manila City Jail - Female Dormitory',
  'Manila City Jail - Annex',
  'Marikina City Jail - Male Dormitory',
  'Marikina City Jail - Female Dormitory',
  'Metro Manila District Jail 1 (Annex 1)',
  'Metro Manila District Jail 2 (Annex 2)',
  'Metro Manila District Jail 3 (Annex 3)',
  'Metro Manila District Jail 4 (Annex 4)',
  'Muntinlupa City Jail - Male Dormitory',
  'Muntinlupa City Jail - Female Dormitory',
  'Navotas City Jail - Male Dormitory',
  'Navotas City Jail - Female Dormitory',
  'Parañaque City Jail - Male Dormitory',
  'Parañaque City Jail - Female Dormitory',
  'Pasay City Jail - Male Dormitory',
  'Pasay City Jail - Female Dormitory',
  'Pasig City Jail - Male Dormitory',
  'Pasig City Jail - Female Dormitory',
  'Pateros Municipal Jail',
  'Quezon City Jail - Male Dormitory',
  'Quezon City Jail - Female Dormitory',
  'San Juan City Jail',
  'Taguig City Jail - Male & Female Dormitory',
  'Valenzuela City Jail - Male & Female Dormitory',
].slice(0, 34);

export const VALUES_FOCUS_TOPICS: readonly string[] = [
  'Flag Ceremony — Integrity & Ethical Stewardship',
  'Flag Ceremony — Servant Leadership in Custodial Care',
  'Opportunity Time — Moral Recovery & Spiritual Resilience',
  'Opportunity Time — Compassionate Safekeeping of PDLs',
  'Interfaith Pastoral Dialogue & Peacebuilding',
  'Family Reconciliation & Restorative Values Session',
];

export const OFFICIAL_FACEBOOK_EMBEDS: readonly FacebookPostEmbed[] = [
  {
    id: 'fb-1',
    title: 'Regional Chaplaincy Pastoral Feature',
    source: 'BJMP CAR Chaplaincy',
    iframeSrc:
      'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FBJMPCARCHAPLAINCY%2Fposts%2Fpfbid02YeBG6KB8M2vj3oR6bGmyHxeuz1fsmYXkHxdFgUvBWKtUGUxvz15SxxVyrB8ftPDyl&show_text=true&width=500',
    height: 736,
  },
  {
    id: 'fb-2',
    title: 'Weekly Spiritual Formation Bulletin',
    source: 'BJMP Chaplaincy Service',
    iframeSrc:
      'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fbjmpchaplaincyservice%2Fposts%2Fpfbid036EBG5JVbawqjtufRqcMLfUThJfmKjHb35XSC62tqmJJXETZY4rrj2MYHJXBMhTuhl&show_text=true&width=500',
    height: 250,
  },
  {
    id: 'fb-3',
    title: 'Values Focus & Command Reflection',
    source: 'BJMP Chaplaincy Service',
    iframeSrc:
      'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fbjmpchaplaincyservice%2Fposts%2Fpfbid02gGok2xknsKjppR63ocLJNmVCs96E8DthD5FZirs6i1pKvinnykdrszJHZypJRAsdl&show_text=true&width=500',
    height: 250,
  },
  {
    id: 'fb-4',
    title: 'Interfaith Service & Outreach Advisory',
    source: 'BJMP Chaplaincy Service',
    iframeSrc:
      'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fbjmpchaplaincyservice%2Fposts%2Fpfbid02AV6wVzVHuDhDZPW1QgEYnheCLgEQMRVR93qGWiXvF9eyWrgkqDvFHQDeW1S8HcmEl&show_text=true&width=500',
    height: 574,
  },
  {
    id: 'fb-5',
    title: 'National Chaplaincy Pastoral Directive',
    source: 'BJMP Chaplaincy Service',
    iframeSrc:
      'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fbjmpchaplaincyservice%2Fposts%2Fpfbid034SeTBB1FVTs6TYnNpFXFH334ZaryaMxCTJKq1rM2DY7ddyTBsgK2jVUojGjYsCbcl&show_text=true&width=500',
    height: 574,
  },
];

export const PASTORAL_ADVISORIES: readonly PastoralAdvisory[] = [
  {
    id: 'adv-2026-01',
    kicker: 'Pastoral Directive',
    date: 'December 2026',
    title: 'Unified Values Focus Curriculum Across All 34 NCR Custodial Units',
    summary:
      'Standardized Monday Flag Ceremony and Opportunity Time reflections aligned with ethical stewardship, human dignity, and restorative care for Persons Deprived of Liberty.',
    body: 'All unit chaplains and designated values officers across the National Capital Region are directed to encode weekly After Activity Reports every Friday prior to 17:00 PST, accompanied by warden-verified attendance and photographic documentation.',
    source: 'BJMP NCR Regional Chaplaincy Section',
    featured: true,
  },
  {
    id: 'adv-2026-02',
    kicker: 'Compliance Schedule',
    date: 'December 2026',
    title: 'Single Carpeta Weekly PDL Profiling & Signed Certification Protocol',
    summary:
      'Updated verification workflow for encoding weekly religious affiliation, pastoral counseling intake, and remaining PDL balances across district and city dormitories.',
    body: 'Unit compliance officers shall submit accurate weekly population figures and attach legible warden-signed copies via the RCS Compliance Kit.',
    source: 'Regional Operations & Compliance Desk',
  },
  {
    id: 'adv-2026-03',
    kicker: 'Interfaith Ministry',
    date: 'November 2026',
    title: 'Accreditation Renewal for Religious Volunteer Organizations (RVOs)',
    summary:
      'Annual screening, spiritual ministry guidelines, and facility visitation scheduling for partner chaplains and faith-based community groups in Metro Manila.',
    body: 'Accredited partners are reminded to coordinate schedules through the Regional Chaplaincy Office at Camp Bagong Diwa at least seven working days prior to special assemblies.',
    source: 'BJMP Chaplaincy Service',
  },
  {
    id: 'adv-2026-04',
    kicker: 'Personnel Welfare',
    date: 'November 2026',
    title: 'Psychospiritual Resilience & Peer Care Sessions for Custodial Officers',
    summary:
      'Monthly stress debriefing, family enrichment counseling, and leadership retreats conducted for shift personnel across high-density NCR facilities.',
    body: 'Unit commanders may request on-site chaplaincy facilitation via the Regional Helpdesk directory.',
    source: 'NCR Pastoral Care Desk',
  },
];

export const FALLBACK_CIRCULARS: MemorandumCircular[] = [
  {
    id: 'mc-2026-04',
    doc_no: 'BJMP-CHS-MC-2026-04',
    date_issued: '2026-10-14',
    year: 2026,
    subject: 'Revised Guidelines on Weekly Values Focus After Activity Reporting and Single Carpeta Verification in NCR Facilities',
    file_url: 'https://www.facebook.com/bjmpchaplaincyservice',
    summary: 'Establishes unified weekly digital encoding protocols, standardized officer rank notation, and warden-signed verification across all 34 NCR jail units.',
  },
  {
    id: 'mc-2025-11',
    doc_no: 'BJMP-CHS-MC-2025-11',
    date_issued: '2025-08-22',
    year: 2025,
    subject: 'Interfaith Religious Volunteer Organization (RVO) Accreditation and Custodial Ministry Standards',
    file_url: 'https://www.facebook.com/bjmpchaplaincyservice',
    summary: 'Outlines background clearance, pastoral ethics covenants, and visitation scheduling for faith-based partners serving Persons Deprived of Liberty.',
  },
  {
    id: 'mc-2024-07',
    doc_no: 'BJMP-DWD-MC-2024-07',
    date_issued: '2024-05-10',
    year: 2024,
    subject: 'Implementation of Moral Recovery and Restorative Spiritual Care Modules During Opportunity Time',
    file_url: 'https://www.facebook.com/bjmpchaplaincyservice',
    summary: 'Mandates structured weekly spiritual formation modules integrated into rehabilitation tracks for both uniformed personnel and residents.',
  },
  {
    id: 'mc-2022-03',
    doc_no: 'BJMP-CHS-MC-2022-03',
    date_issued: '2022-03-18',
    year: 2022,
    subject: 'Standard Operating Procedure on Bereavement Support, Crisis Intervention, and Hospital Pastoral Visits',
    file_url: 'https://www.facebook.com/bjmpchaplaincyservice',
    summary: 'Provides immediate chaplaincy response channels for personnel emergencies, bereavement rites, and compassionate counseling.',
  },
  {
    id: 'mc-2019-09',
    doc_no: 'BJMP-CHS-MC-2019-09',
    date_issued: '2019-09-05',
    year: 2019,
    subject: 'Institutionalization of the Single Carpeta Religious & Spiritual Welfare Profiling System',
    file_url: 'https://www.facebook.com/bjmpchaplaincyservice',
    summary: 'Creates standardized longitudinal tracking of spiritual welfare participation within each PDL individual carpeta.',
  },
  {
    id: 'mc-2014-02',
    doc_no: 'BJMP-MC-2014-02',
    date_issued: '2014-02-11',
    year: 2014,
    subject: 'Charter and Operational Mandate of Regional Chaplaincy Sections Nationwide',
    file_url: 'https://www.facebook.com/bjmpchaplaincyservice',
    summary: 'Defines the administrative structure, pastoral jurisdiction, and reporting lines of Regional Chaplaincy Sections.',
  },
];

export const FALLBACK_AAR_RECORDS: AarSubmission[] = [
  {
    id: 'aar-seed-1',
    activity_date: '2026-12-07',
    jail_unit: 'Taguig City Jail - Male & Female Dormitory',
    fullname_rank: 'JO2 SANTOS, MARCO R.',
    activity_type: 'Flag Ceremony — Integrity & Ethical Stewardship',
    sender_name: 'Weekly Flag Ceremony Values Reflection',
    submitted_by: 'taguig_rcs',
    file_url: '',
  },
  {
    id: 'aar-seed-2',
    activity_date: '2026-12-07',
    jail_unit: 'Quezon City Jail - Male Dormitory',
    fullname_rank: 'SJO1 REYES, ELENA M.',
    activity_type: 'Opportunity Time — Moral Recovery & Spiritual Resilience',
    sender_name: 'PDL Restorative Values Assembly',
    submitted_by: 'qcjmd_chaplaincy',
    file_url: '',
  },
  {
    id: 'aar-seed-3',
    activity_date: '2026-12-04',
    jail_unit: 'Manila City Jail - Female Dormitory',
    fullname_rank: 'JO1 DELA CRUZ, JUAN A.',
    activity_type: 'Family Reconciliation & Restorative Values Session',
    sender_name: 'Advent Pastoral Reflection & Counseling',
    submitted_by: 'mcjfd_unit',
    file_url: '',
  },
  {
    id: 'aar-seed-4',
    activity_date: '2026-12-02',
    jail_unit: 'Metro Manila District Jail 1 (Annex 1)',
    fullname_rank: 'JINSP MENDOZA, CARLOS D.',
    activity_type: 'Interfaith Pastoral Dialogue & Peacebuilding',
    sender_name: 'District Interfaith Chaplains Coordination',
    submitted_by: 'mmdj1_admin',
    file_url: '',
  },
];

export const FALLBACK_SC_RECORDS: SingleCarpetaSubmission[] = [
  {
    id: 'sc-seed-1',
    date_submitted: '2026-12-08',
    jail_unit: 'Taguig City Jail - Male & Female Dormitory',
    weekly_covered: 'Dec 1 – Dec 7, 2026',
    jail_population: 1420,
    encoded_this_week: 1385,
    remaining_pdl: 35,
    submitted_by: 'taguig_rcs',
  },
  {
    id: 'sc-seed-2',
    date_submitted: '2026-12-08',
    jail_unit: 'Quezon City Jail - Female Dormitory',
    weekly_covered: 'Dec 1 – Dec 7, 2026',
    jail_population: 684,
    encoded_this_week: 684,
    remaining_pdl: 0,
    submitted_by: 'qcjfd_unit',
  },
  {
    id: 'sc-seed-3',
    date_submitted: '2026-12-06',
    jail_unit: 'Pasig City Jail - Male Dormitory',
    weekly_covered: 'Dec 1 – Dec 7, 2026',
    jail_population: 912,
    encoded_this_week: 860,
    remaining_pdl: 52,
    submitted_by: 'pasig_rcs',
  },
];
