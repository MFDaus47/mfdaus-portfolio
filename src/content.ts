/**
 * Single content file for the MFDaus portfolio.
 * Public copy only. Do not invent facts. Do not publish IC numbers,
 * matric numbers, activity transcripts, or certificate scans.
 * Tailor-Ease is excluded.
 */

export const site = {
  name: "Muhammad Firdaus",
  shortName: "MFDaus",
  title: "Muhammad Firdaus — Back-end developer",
  description:
    "Portfolio of Muhammad Firdaus (MFDaus), Malaysian IT student and aspiring back-end developer. CIMB ASEAN Scholar. Bachelor of Information Technology with Honours, UTHM. Featured work: B.L.A.S.T.",
  url: "https://mfdaus.dev",
  locale: "en_MY",
  ogImage: "/photos/convocation-speech-1200.jpg",
  email: "mfdaus3158@gmail.com",
  linkedin: "https://www.linkedin.com/in/mfdaus/",
  github: "https://github.com/MFDaus47",
  cvHref: "/cv",
  cvPdfHref: "/cv/Muhammad-Firdaus-CV.pdf",
  cvPdfReady: false,
};

export const flags = {
  showPlaceholders: false,
};

export type Photo = {
  id: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  variants: { file: number; w: number }[];
};

export const photos = {
  speech: {
    id: "convocation-speech",
    alt: "Muhammad Firdaus in academic dress speaking at the podium during UTHM’s 25th Convocation in Dewan Sultan Ibrahim.",
    caption: "Graduate representative speech, Istiadat Konvokesyen ke-25, Dewan Sultan Ibrahim, 6 December 2025.",
    width: 1600,
    height: 1066,
    variants: [
      { file: 800, w: 800 },
      { file: 1200, w: 1200 },
      { file: 1600, w: 1600 },
    ],
  },
  stage: {
    id: "anugerah-canselor-stage",
    alt: "UTHM TV broadcast still of Muhammad Firdaus on stage, captioned Anugerah Canselor, Diploma Teknologi Maklumat.",
    caption: "Anugerah Canselor, Muhammad Firdaus, Diploma Teknologi Maklumat. UTHM TV, 25th Convocation.",
    width: 1600,
    height: 738,
    variants: [
      { file: 800, w: 800 },
      { file: 1200, w: 1200 },
      { file: 1600, w: 1600 },
    ],
  },
  medal: {
    id: "canselor-medal",
    alt: "Chancellor’s Award medal in its presentation box.",
    caption: "Chancellor’s Award medal.",
    width: 602,
    height: 1190,
    variants: [{ file: 800, w: 602 }],
  },
  cimbBoard: {
    id: "cimb-award-board",
    alt: "CIMB ASEAN Scholarship Award 2025 board naming Muhammad Firdaus for Bachelor of Information Technology.",
    caption: "CIMB ASEAN Scholarship Award 2025, Bachelor of Information Technology.",
    width: 800,
    height: 1422,
    variants: [{ file: 800, w: 800 }],
  },
  cimbGroup: {
    id: "cimb-scholars-group",
    alt: "Group photograph from the CIMB ASEAN Scholarship 10th-anniversary event with the 2025 scholars.",
    caption: "CIMB ASEAN Scholarship 2025 scholars, 10th-anniversary event.",
    width: 1600,
    height: 1067,
    variants: [
      { file: 800, w: 800 },
      { file: 1200, w: 1200 },
      { file: 1600, w: 1600 },
    ],
  },
  ministry: {
    id: "ministry-higher-education",
    alt: "Five people standing together at the Ministry of Higher Education.",
    caption: "At the Ministry of Higher Education.",
    width: 1200,
    height: 675,
    variants: [
      { file: 800, w: 800 },
      { file: 1200, w: 1200 },
    ],
  },
} as const satisfies Record<string, Photo>;

export const hero = {
  name: "Muhammad Firdaus",
  kicker: "Back-end developer · CIMB ASEAN Scholar · UTHM",
  statement:
    "I build back-end systems that keep people on course — from live platforms for Johor STEM Hub and ScholarshipInfoMY to a wearable that lets visually impaired sprinters run without a guide.",
  statementShort: "I build back-end systems that keep people on course.",
  captionShort: "Graduate representative speech, 25th Convocation, 6 December 2025.",
  location: "Kluang, Johor, Malaysia",
  status: "Open to internships and junior back-end roles",
  photo: photos.speech,
};

export const telemetry = [
  { id: "cgpa", label: "Diploma CGPA", value: "3.78", note: "UTHM, Information Technology" },
  { id: "dean", label: "Dean's List", value: "Every semester", note: "Diploma" },
  { id: "cimb", label: "CIMB ASEAN Scholar", value: "1 of 11", note: "Asia, 2025 cohort" },
  { id: "idrive", label: "iDRIVE 2024", value: "Gold", note: "B.L.A.S.T · 15 July 2024" },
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
    "BLAST is a team-built wearable belt. A Python program on a Raspberry Pi uses OpenCV to detect the lane, then issues directional audio through earphones so the runner can correct course without a sighted guide.",
  tech: ["Python", "OpenCV", "Raspberry Pi"],
  result:
    "iDRIVE 2024 Gold Award, certificate dated 15 July 2024, UTHM.",
  role: {
    placeholder: false,
    text: "Main developer of the Python program that runs on the Raspberry Pi — OpenCV lane detection and the directional-audio logic.",
  },
  teammates: {
    placeholder: false,
    text: "Team: Muhammad Firdaus, Iskandar Dzulkarnain bin Abdullah, Auji Amalin binti Adam, Shelena Soosay Nathan.",
    note: "",
    names: [
      "Muhammad Firdaus",
      "Iskandar Dzulkarnain bin Abdullah",
      "Auji Amalin binti Adam",
      "Shelena Soosay Nathan",
    ],
  },
  photos: [
    {
      id: "belt",
      alt: "Placeholder for a photo of the BLAST wearable belt prototype on a running track.",
      caption: "Belt prototype — add photo",
    },
    {
      id: "idrive",
      alt: "Placeholder for a photo of the BLAST team at iDRIVE 2024 with the Gold Award.",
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
    dates: "",
    summary: "Freelance back-end work for Johor STEM Hub, done during diploma studies.",
    stack: [],
    stackConfirmed: false,
    placeholder: true,
    placeholderNote: "Confirm dates and tech stack.",
  },
  {
    id: "scholarshipinfo",
    kind: "freelance",
    title: "Back-end work",
    org: "ScholarshipInfoMY",
    dates: "",
    summary:
      "Live freelance back-end work on ScholarshipInfoMY, a Malaysian education-opportunity channel.",
    stack: [],
    stackConfirmed: false,
    placeholder: true,
    placeholderNote: "Confirm role, dates, and stack.",
  },
  {
    id: "eventvista",
    kind: "personal",
    title: "EventVista",
    org: "Personal",
    dates: "",
    summary: "Self-taught event management system.",
    stack: [],
    stackConfirmed: false,
    placeholder: true,
    placeholderNote: "Confirm stack, repo, and live URL if any.",
  },
  {
    id: "volunteer",
    kind: "personal",
    title: "Volunteer Link UTHM",
    org: "Personal · UTHM",
    dates: "",
    summary: "Campus volunteer-matching project.",
    stack: [],
    stackConfirmed: false,
    placeholder: true,
    placeholderNote: "Confirm description, stack, and links.",
  },
  {
    id: "firsttrip",
    kind: "personal",
    title: "FirstTrip-MY",
    org: "Personal",
    dates: "2025",
    summary:
      "Cost estimator for Malaysians travelling out of state for the first time — interviews and event sessions.",
    stack: ["TypeScript", "React", "Vite", "Express", "MongoDB", "Docker"],
    stackConfirmed: true,
    href: "https://github.com/MFDaus47/FirstTrip-MY",
  },
];

export const story = {
  sector: "S04",
  title: "Anugerah Canselor",
  date: "6 December 2025",
  lapIntro:
    "The lap starts in Kluang, at a day school where UTHM was the first choice. Seven checkpoints later it reaches the convocation stage.",
  awardNote:
    "Chancellor’s Award, Diploma in Information Technology, UTHM 25th Convocation (Istiadat Konvokesyen ke-25).",
  role: "Graduate representative",
  speech:
    "Gave the graduates’ speech that day — a day-school student from Kluang whose first-choice university was UTHM.",
  youtube: {
    id: "CBR4aG124AE",
    start: 9460,
    label: "Watch the graduates’ speech (starts at 2:37:40)",
    href: "https://www.youtube.com/live/CBR4aG124AE?t=9460",
  },
  cimb: {
    title: "CIMB ASEAN Scholarship 2025",
    body: "One of 11 scholars in Asia. The award supports the Bachelor of Information Technology with Honours at UTHM (since March 2025).",
  },
  leadPhoto: photos.stage,
  gallery: [photos.medal, photos.cimbBoard, photos.cimbGroup],
};

export const srn = {
  org: "Sekretariat Rukun Negara (SRN) UTHM",
  roles: [
    { title: "Deputy Secretary", dates: "2022/2023" },
    { title: "Deputy President I", dates: "2023/2024" },
    {
      title: "Appointed President; stepped back to Deputy Secretary",
      dates: "",
    },
  ],
  /** Editable. Leave empty until the appointment year is confirmed. */
  presidentYear: "",
};

export type AchievementItem = {
  title: string;
  meta: string;
};

export const achievements = {
  awards: {
    featured: [
      {
        title: "Chancellor’s Award (Anugerah Canselor)",
        meta: "Diploma in Information Technology · UTHM 25th Convocation · 6 Dec 2025",
      },
      {
        title: "CIMB ASEAN Scholarship",
        meta: "2025 · 1 of 11 in Asia · Bachelor of Information Technology with Honours",
      },
      {
        title: "iDRIVE Gold Award",
        meta: "B.L.A.S.T · UTHM · 15 July 2024",
      },
    ] satisfies AchievementItem[],
    more: [
      { title: "Dean’s List", meta: "Every semester · Diploma, UTHM" },
      { title: "Winner, SDGs Idea Project", meta: "Global Goals Youth" },
      { title: "SPM", meta: "8A · SMK Sultan Abdul Jalil" },
    ] satisfies AchievementItem[],
  },
  leadership: {
    featured: [
      {
        title: "Vice President I, Residential College Student Leadership Council (MPP Kolej Kediaman)",
        meta: "Pagoh Campus",
      },
      {
        title: "Deputy Head of Unit, Student Representative Council",
        meta: "Dewan Perwakilan Mahasiswa",
      },
    ] satisfies AchievementItem[],
    more: [
      {
        title: "Registration Secretariat",
        meta: "MHS Residential College",
      },
      {
        title: "Committee, Bajurity: Recycle for Charity",
        meta: "6 January 2023",
      },
    ] satisfies AchievementItem[],
  },
  community: {
    featured: [
      {
        title: "Johor Unity Ambassador (Duta Perpaduan Johor)",
        meta: "Jabatan Perpaduan Negara dan Integrasi Nasional Negeri Johor",
      },
      {
        title: "Delegate, Asia World Peace Summit",
        meta: "30 March 2023",
      },
    ] satisfies AchievementItem[],
    more: [
      { title: "Global Peace Initiator", meta: "Global Goals Youth" },
      {
        title: "Participant, Johor International Youth Conference 2023",
        meta: "7 October 2023 · Persada Johor International Convention Centre",
      },
      {
        title: "Secretariat, Debat & Pidato Piala Menteri Besar Johor",
        meta: "Institut Dato’ Onn",
      },
    ] satisfies AchievementItem[],
  },
};

export const education = [
  {
    school: "Universiti Tun Hussein Onn Malaysia",
    programme: "Bachelor of Information Technology with Honours",
    dates: "Since March 2025",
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
  { href: "#story", label: "Checkpoints" },
  { href: "#achievements", label: "Awards" },
  { href: "#contact", label: "Contact" },
] as const;

export const sectors = [
  { id: "grid", href: "#grid", mark: "LANE 01", label: "Grid" },
  { id: "blast", href: "#blast", mark: "LANE 02", label: "B.L.A.S.T" },
  { id: "work", href: "#work", mark: "LANE 03", label: "Work" },
  { id: "story", href: "#story", mark: "LANE 04", label: "Lap" },
  { id: "achievements", href: "#achievements", mark: "LANE 05", label: "Podium" },
  { id: "contact", href: "#contact", mark: "LANE 06", label: "Pit" },
] as const;

export const blastBeats = [
  {
    id: "problem",
    title: "Problem",
    body: "Visually impaired sprinters usually need a sighted guide to stay in lane. That limits independent training.",
  },
  {
    id: "vision",
    title: "How the Pi sees the lane",
    body: "OpenCV on a Raspberry Pi reads the painted lines and judges whether the runner is drifting.",
  },
  {
    id: "audio",
    title: "Directional audio cue",
    body: "Left or right tones in the earphones steer them back — no second person on the track.",
  },
  {
    id: "gold",
    title: "iDRIVE 2024 Gold",
    body: "Certificate dated 15 July 2024, UTHM. Team: Muhammad Firdaus, Iskandar Dzulkarnain bin Abdullah, Auji Amalin binti Adam, Shelena Soosay Nathan.",
  },
];

export const quote = {
  text: "This isn’t the finish line. It’s the start of a harder race.",
  source: "Graduate representative speech, 6 December 2025",
};

export const timeline = [
  {
    id: "kluang",
    mark: "CP 01",
    title: "Kluang day school",
    meta: "First-choice university was UTHM.",
    photo: null as Photo | null,
  },
  {
    id: "diploma",
    mark: "CP 02",
    title: "Diploma in Information Technology",
    meta: "UTHM Pagoh · 2022–2024 · CGPA 3.78",
    photo: null as Photo | null,
  },
  {
    id: "dean",
    mark: "CP 03",
    title: "Dean’s List",
    meta: "Every semester",
    photo: null as Photo | null,
  },
  {
    id: "idrive",
    mark: "CP 04",
    title: "iDRIVE Gold",
    meta: "B.L.A.S.T · 15 July 2024",
    photo: null as Photo | null,
  },
  {
    id: "canselor",
    mark: "CP 05",
    title: "Anugerah Canselor",
    meta: "Graduate speech · 6 December 2025",
    photo: photos.stage,
  },
  {
    id: "cimb",
    mark: "CP 06",
    title: "CIMB ASEAN Scholar",
    meta: "2025 · 1 of 11 in Asia",
    photo: photos.cimbGroup,
  },
  {
    id: "bit",
    mark: "CP 07",
    title: "Bachelor of Information Technology with Honours",
    meta: "UTHM · since March 2025",
    photo: photos.cimbBoard,
  },
];

export const excluded = ["Tailor-Ease"] as const;
