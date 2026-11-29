/**
 * Single content file for the MFDaus portfolio.
 * Edit copy here. Do not invent facts in templates.
 *
 * Source note: the attached research brief was not present in this environment.
 * Facts below are limited to the build brief plus public sources (LinkedIn
 * /in/mfdaus, The Star 15 Oct 2025, GitHub MFDaus47, UTHM convocation dates).
 * Items marked PLACEHOLDER must be filled by Muhammad Firdaus.
 */

export const site = {
  name: "Muhammad Firdaus",
  shortName: "MFDaus",
  title: "Muhammad Firdaus — Back-end developer",
  description:
    "Portfolio of Muhammad Firdaus (MFDaus), Malaysian IT student and aspiring back-end developer. CIMB ASEAN Scholar, UTHM. Featured work: B.L.A.S.T, freelance back-end, campus systems.",
  url: "https://mfdaus.dev",
  locale: "en_MY",
  ogImage: "/og.svg",
  email: "mfdaus3158@gmail.com",
  linkedin: "https://www.linkedin.com/in/mfdaus/",
  github: "https://github.com/MFDaus47",
  cvHref: "/cv",
  cvPdfHref: "/cv/Muhammad-Firdaus-CV.pdf",
  /** Set true once public/cv/Muhammad-Firdaus-CV.pdf is added. */
  cvPdfReady: false,
};

export const hero = {
  name: "Muhammad Firdaus",
  kicker: "Back-end developer · CIMB ASEAN Scholar · UTHM",
  statement:
    "I ship back-end systems that keep people on course — from freelance campus platforms that paid for my diploma to a wearable that lets visually impaired sprinters run without a guide.",
  location: "Kluang, Johor, Malaysia",
  status: "Open to internships and junior back-end roles",
};

export const telemetry = [
  { id: "cgpa", label: "Diploma CGPA", value: "3.78", note: "UTHM, Information Technology" },
  { id: "dean", label: "Dean's List", value: "Every semester", note: "Diploma" },
  { id: "cimb", label: "CIMB ASEAN Scholar", value: "1 of 11", note: "Asia, 2025 cohort" },
  { id: "idrive", label: "iDRIVE 2024", value: "Gold · Top 5", note: "B.L.A.S.T" },
  { id: "letters", label: "Official letters", value: "~200", note: "SRN UTHM documentation" },
] as const;

export const blast = {
  sector: "S02",
  name: "B.L.A.S.T",
  fullName: "Blind Assistance for Sprinting Track",
  dates: "Mar 2024 – Jun 2024",
  summary:
    "A wearable belt that keeps visually impaired sprinters in their lane without a sighted guide, using on-device vision and directional audio.",
  problem:
    "Visually impaired sprinters usually need a sighted guide to stay in lane. That limits independent training and makes competitive running harder to access.",
  solution:
    "BLAST is a team-built wearable belt. The software path is the centre of this case study: a Python program on a Raspberry Pi uses OpenCV to detect the lane, then issues directional audio through earphones so the runner can correct course without a sighted guide.",
  tech: ["Python", "OpenCV", "Raspberry Pi"],
  result:
    "Gold and Top 5 at iDRIVE 2024. Favourite project: computer vision on a device a sprinter actually wears — not a slide deck.",
  role: {
    placeholder: false,
    text: "Main developer of the Python program that runs on the Raspberry Pi — OpenCV lane detection and the directional-audio logic.",
  },
  teammates: {
    placeholder: true,
    text: "Team project. Teammate names still to be added.",
    names: [] as string[],
  },
  photos: [
    {
      id: "belt",
      alt: "Placeholder for a photo of the BLAST wearable belt prototype on a running track.",
      caption: "Belt prototype — add photo",
    },
    {
      id: "idrive",
      alt: "Placeholder for a photo of the BLAST team at iDRIVE 2024 with Gold and Top 5 recognition.",
      caption: "iDRIVE 2024 — add photo",
    },
    {
      id: "track",
      alt: "Placeholder for a photo of BLAST being tested with a sprinter, showing earphones and the lane.",
      caption: "Track test — add photo",
    },
  ],
};

export type WorkKind = "freelance" | "personal" | "current";

export type WorkItem = {
  id: string;
  kind: WorkKind;
  title: string;
  org: string;
  dates: string;
  summary: string;
  stack: string[];
  stackConfirmed: boolean;
  href?: string;
  placeholder?: boolean;
  placeholderNote?: string;
};

export const work: WorkItem[] = [
  {
    id: "hrms",
    kind: "current",
    title: "Software Developer (Outsourced)",
    org: "HRSB One HRMS",
    dates: "Aug 2026 – present",
    summary:
      "Fixing production bugs in a live HR management system as part of an outsourced development team.",
    stack: ["GitHub", "Bitbucket", "Heroku", "Google Cloud"],
    stackConfirmed: true,
  },
  {
    id: "stem",
    kind: "freelance",
    title: "Back-end developer",
    org: "Johor STEM Hub",
    dates: "Diploma years",
    summary:
      "Freelance back-end work that went toward diploma fees. Live production work, not a class exercise.",
    stack: [],
    stackConfirmed: false,
    placeholderNote: "PLACEHOLDER: confirm dates and tech stack (e.g. PHP/Laravel, Node, database).",
  },
  {
    id: "scholarshipinfo",
    kind: "freelance",
    title: "Back-end work",
    org: "ScholarshipInfoMY",
    dates: "PLACEHOLDER: dates",
    summary:
      "Live freelance back-end work on ScholarshipInfoMY, a Malaysian education-opportunity channel.",
    stack: [],
    stackConfirmed: false,
    placeholder: true,
    placeholderNote: "PLACEHOLDER: confirm role, dates, and stack.",
  },
  {
    id: "eventvista",
    kind: "personal",
    title: "EventVista",
    org: "Personal",
    dates: "PLACEHOLDER: dates",
    summary:
      "Self-taught event management system, built while funding diploma study.",
    stack: [],
    stackConfirmed: false,
    placeholderNote: "PLACEHOLDER: confirm stack, repo, and live URL if any.",
  },
  {
    id: "volunteer",
    kind: "personal",
    title: "Volunteer Link UTHM",
    org: "Personal · UTHM",
    dates: "PLACEHOLDER: dates",
    summary:
      "Campus volunteer-matching project. PLACEHOLDER: one-line problem and what you shipped.",
    stack: [],
    stackConfirmed: false,
    placeholder: true,
    placeholderNote: "PLACEHOLDER: confirm description, stack, and links.",
  },
  {
    id: "firsttrip",
    kind: "personal",
    title: "FirstTrip-MY",
    org: "Personal",
    dates: "2025",
    summary:
      "Cost estimator for Malaysians travelling out of state for the first time — interviews and event sessions. Written after the CIMB interview trip from Johor to Kuala Lumpur on public transport.",
    stack: ["TypeScript", "React", "Vite", "Express", "MongoDB", "Docker"],
    stackConfirmed: true,
    href: "https://github.com/MFDaus47/FirstTrip-MY",
  },
];

export const story = {
  sector: "S04",
  title: "Anugerah Canselor",
  date: "11 December 2025",
  awardNote: "Highest diploma award at UTHM’s 25th convocation.",
  role: "Graduates’ Representative",
  speech:
    "Spoke for the diploma graduates: juggling part-time work, an uncle who paid the registration fees, and the line that closed the speech — KITA BAGI JADI!",
  youtube: {
    id: "CBR4aG124AE",
    start: 9460,
    label: "Watch the graduates’ speech (starts at 2:37:40)",
    href: "https://www.youtube.com/live/CBR4aG124AE?t=9460",
  },
  cimb: {
    title: "CIMB ASEAN Scholarship 2025",
    body: "One of 11 scholars in Asia, from more than 6,000 applicants. The award funds the Bachelor of Information Technology at UTHM (2025–2028).",
  },
};

export const leadership = [
  {
    org: "Sekretariat Rukun Negara UTHM",
    roles: [
      { title: "President", dates: "Dec 2024 – present" },
      { title: "Vice Chairman 1", dates: "Nov 2023 – Dec 2024" },
      { title: "Deputy Secretary", dates: "Dec 2022 – May 2025", note: "Incoming and outgoing mail, letter templates, roughly 200 official letters." },
    ],
  },
  {
    org: "Student Leadership Council (Majlis Kepimpinan Pelajar), Kolej Kediaman Kampus Pagoh",
    roles: [
      { title: "Vice Chairman 1", dates: "Sep 2023 – Aug 2024", note: "Oversaw subdivisions and Exco teams for student welfare and programmes." },
    ],
  },
  {
    org: "Student Parliamentary taskforce (Majlis Pelaksana Dewan Perwakilan Mahasiswa)",
    roles: [
      {
        title: "Vice Head of Hall Management",
        dates: "Sep 2023 – Aug 2024",
        note: "Planning and running Student Parliamentary activity. LinkedIn lists a nomination by the Chief Minister of Johor.",
      },
    ],
  },
  {
    org: "Johor Youth Ambassador",
    roles: [{ title: "Ambassador", dates: "Current (LinkedIn headline)" }],
  },
];

export const directedEvents = {
  placeholder: true,
  note: "PLACEHOLDER: events you directed (name, date, your role). Add rows in content.ts.",
  items: [] as { name: string; dates: string; role: string }[],
};

export const awards = [
  {
    title: "Anugerah Canselor",
    meta: "UTHM · 11 Dec 2025 · highest diploma award",
  },
  {
    title: "CIMB ASEAN Scholarship",
    meta: "2025 · 1 of 11 scholars in Asia",
  },
  {
    title: "iDRIVE Gold and Top 5",
    meta: "2024 · B.L.A.S.T",
  },
  {
    title: "Dean’s List",
    meta: "Every semester · Diploma IT, UTHM",
  },
  {
    title: "Diploma in Information Technology",
    meta: "CGPA 3.78 · UTHM · 2022–2024",
  },
  {
    title: "SPM",
    meta: "8A · SMK Sultan Abdul Jalil",
  },
];

export const certifications = {
  placeholder: true,
  note: "PLACEHOLDER: certifications (name, issuer, year). Add them in content.ts — do not leave vendor logos without the certificate.",
  items: [] as { title: string; issuer: string; year: string }[],
};

export const education = [
  {
    school: "Universiti Tun Hussein Onn Malaysia",
    programme: "Bachelor of Information Technology",
    dates: "2025 – 2028",
  },
  {
    school: "Universiti Tun Hussein Onn Malaysia",
    programme: "Diploma in Information Technology",
    dates: "2022 – 2024",
    meta: "CGPA 3.78",
  },
];

export const nav = [
  { href: "#blast", label: "BLAST" },
  { href: "#work", label: "Work" },
  { href: "#story", label: "Story" },
  { href: "#leadership", label: "Leadership" },
  { href: "#awards", label: "Awards" },
  { href: "#contact", label: "Contact" },
] as const;

export const sectors = [
  { id: "grid", href: "#grid", mark: "S01", label: "Grid" },
  { id: "blast", href: "#blast", mark: "S02", label: "BLAST" },
  { id: "work", href: "#work", mark: "S03", label: "Work" },
  { id: "story", href: "#story", mark: "S04", label: "Story" },
  { id: "leadership", href: "#leadership", mark: "S05", label: "Lead" },
  { id: "awards", href: "#awards", mark: "S06", label: "Awards" },
  { id: "contact", href: "#contact", mark: "S07", label: "Pit" },
] as const;

export const excluded = ["Tailor-Ease"] as const;
