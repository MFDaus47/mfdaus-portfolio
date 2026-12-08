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
  blastTest: {
    id: "blast-prototype-test",
    alt: "Testing the B.L.A.S.T prototype: a Raspberry Pi with a camera on a chest harness, wired to a power bank and a phone.",
    caption: "Testing the B.L.A.S.T prototype.",
    width: 2000,
    height: 1500,
    variants: [
      { file: 800, w: 800 },
      { file: 1200, w: 1200 },
    ],
  },
  spm: {
    id: "spm-ceremony",
    alt: "Students holding their SPM grade cards at the results announcement ceremony, SMK Sultan Abdul Jalil.",
    caption: "SPM results ceremony, SMK Sultan Abdul Jalil.",
    width: 2000,
    height: 1333,
    variants: [
      { file: 800, w: 800 },
      { file: 1200, w: 1200 },
    ],
  },
  cimbAward: {
    id: "cimb-award-presentation",
    alt: "Muhammad Firdaus holding the CIMB ASEAN Scholarship Award 2025 certificate, standing between two CIMB guests in front of his name on the stage screen.",
    caption: "Receiving the CIMB ASEAN Scholarship Award 2025.",
    width: 2000,
    height: 1333,
    variants: [
      { file: 800, w: 800 },
      { file: 1200, w: 1200 },
    ],
  },
  inspirasi: {
    id: "anugerah-inspirasi",
    alt: "Muhammad Firdaus in a black suit holding a framed certificate and a glass trophy beside the Anugerah Inspirasi Mahasiswa 2024 banner.",
    caption: "Anugerah Inspirasi Mahasiswa 2024, 13 December 2024.",
    width: 1500,
    height: 2000,
    variants: [{ file: 800, w: 800 }],
  },
  top5: {
    id: "blast-top5",
    alt: "Presentation screen reading Top 5, IT 41, Blind Assistant for Sprinting Track (B.L.A.S.T), next to a UTHM exhibition banner.",
    caption: "B.L.A.S.T named a Top 5 project at the exhibition.",
    width: 2000,
    height: 1325,
    variants: [
      { file: 800, w: 800 },
      { file: 1200, w: 1200 },
    ],
  },
  meeting: {
    id: "campus-meeting",
    alt: "Muhammad Firdaus in a black suit speaking at a long meeting table in a campus hall.",
    caption: "Meeting session with Jabatan Perpaduan Negara dan Integrasi Nasional.",
    width: 2000,
    height: 1333,
    variants: [{ file: 800, w: 800 }],
  },
  appointment: {
    id: "barokah-appointment",
    alt: "Ten people in formal dress holding UTHM folders in front of the Dewan Barokah Sri Village sign.",
    caption: "Appointment ceremony of Dewan Perwakilan Mahasiswa, Dewan Barokah Sri Village.",
    width: 1280,
    height: 960,
    variants: [{ file: 800, w: 800 }],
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
    "I build reliable back-end systems for people who need them, from Johor STEM Hub’s platform to B.L.A.S.T., the Gold-winning wearable that keeps blind sprinters in their lane.",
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
    "BLAST is a team-built wearable belt. A Python program on a Raspberry Pi uses OpenCV to detect the lane, then issues directional audio through earphones. It stays silent while the runner holds the middle of the lane and beeps only when they stray off the straight line.",
  tech: ["Python", "OpenCV", "Raspberry Pi 5"],
  result:
    "iDRIVE 2024 Gold medal and Top 5 Best Project that aids the blind. Final-year diploma project, UTHM, 15 July 2024.",
  role: {
    placeholder: false,
    text: "Main developer of the Python program on the Raspberry Pi: HSV colour segmentation, Canny edges, a probabilistic Hough transform, perspective transform and histogram lane identification, plus an HSV calibration tool and the directional-audio logic.",
  },
  teammates: {
    placeholder: false,
    text: "Team: Muhammad Firdaus, Iskandar Dzulkarnain bin Abdullah, Auji Amalin binti Adam, Shelena Soosay Nathan.",
    note: "",
    names: [
      "Muhammad Firdaus",
      "Iskandar Dzulkarnain bin Abdullah",
      "Auji Amalin binti Adam",
      "Dr. Shelena Soosay Nathan",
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

export type WorkKind = "freelance" | "personal" | "current" | "past";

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
  linkLabel?: string;
  placeholder?: boolean;
  placeholderNote?: string;
};

export const work: WorkItem[] = [
  {
    id: "hrms",
    kind: "past",
    title: "Outsourced Software Developer",
    org: "HRSB ONE HRMS",
    dates: "Aug – Nov 2026",
    summary:
      "Resolved production issues in a live Human Resource Management System: payroll, WDMS attendance API integration and business unit management.",
    stack: ["Laravel", "WDMS API", "Bitbucket CI/CD", "AWS EC2", "AWS S3", "SSH"],
    stackConfirmed: true,
  },
  {
    id: "stem",
    kind: "freelance",
    title: "Back-end developer",
    org: "Johor STEM Hub",
    dates: "Jan – Mar 2025",
    summary:
      "Built the back-end of the Johor STEM Hub platform, with data retrieval and validation that keep the data correct.",
    stack: ["PHP", "MySQL", "GitHub"],
    stackConfirmed: true,
    href: "https://www.johorstemhub.com",
    linkLabel: "johorstemhub.com",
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
    id: "firsttrip",
    kind: "personal",
    title: "FirstTrip-MY",
    org: "Personal",
    dates: "2025",
    summary:
      "Estimates domestic travel costs for first-time travellers heading out of state for interviews and events: compares transport options and adds accommodation and daily meals.",
    stack: ["TypeScript", "React", "Express", "MongoDB", "Docker"],
    stackConfirmed: true,
    href: "https://github.com/MFDaus47/FirstTrip-MY",
    linkLabel: "GitHub",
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
];

export const story = {
  sector: "S04",
  title: "Anugerah Canselor",
  date: "6 December 2025",
  lapIntro:
    "The lap starts in Kluang, where UTHM was always the first choice. Five checkpoints later it reaches the convocation stage.",
  awardNote:
    "Chancellor’s Award, the highest award for diploma graduates. Diploma in Information Technology, UTHM 25th Convocation (Istiadat Konvokesyen ke-25).",
  role: "Diploma Graduate Representative",
  speech:
    "Spoke for the diploma graduates that day: a student from Kluang whose first-choice university was UTHM.",
  youtube: {
    id: "CBR4aG124AE",
    start: 9460,
    label: "Watch the graduates’ speech (starts at 2:37:40)",
    href: "https://www.youtube.com/live/CBR4aG124AE?t=9460",
  },
  cimb: {
    title: "CIMB ASEAN Scholarship 2025",
    body: "One of 11 scholars in Asia, fully funded under the CIMB Foundation. It was awarded as the degree began and supports the Bachelor of Information Technology with Honours at UTHM (since March 2025).",
  },
  leadPhoto: photos.stage,
  gallery: [photos.medal, photos.cimbBoard, photos.cimbGroup],
};

export const srn = {
  org: "Sekretariat Rukun Negara (SRN) UTHM",
  roles: [
    { title: "Deputy Secretary", dates: "2022/2023" },
    { title: "Vice President I", dates: "2023/2024" },
    { title: "Secretary", dates: "2024/2025" },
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
        meta: "Highest award for diploma graduates · UTHM 25th Convocation · 6 Dec 2025",
      },
      {
        title: "CIMB ASEAN Scholarship",
        meta: "2025 · 1 of 11 in Asia · Fully funded · Bachelor of Information Technology",
      },
      {
        title: "iDRIVE Gold Award",
        meta: "Diploma final-year project B.L.A.S.T · Top 5 Best Project that aids the blind",
      },
    ] satisfies AchievementItem[],
    more: [
      { title: "Anugerah Inspirasi Mahasiswa 2024", meta: "Best Program Director, Nationhood and Patriotism" },
      { title: "Finalist, ICDL Asia Digital Challenge", meta: "2025" },
      { title: "Johor Youth Ambassador", meta: "Nominated by the Chief Minister of Johor" },
      { title: "Dean’s List", meta: "Every semester · Diploma, UTHM" },
      { title: "Winner, Best SDGs Video Project", meta: "Delegates from across Asia" },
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
    meta: "Year 2 · CGPA 3.66",
  },
  {
    school: "Universiti Tun Hussein Onn Malaysia",
    programme: "Diploma in Information Technology",
    dates: "Aug 2022 – Jan 2025",
    meta: "CGPA 3.78 · Chancellor’s Award",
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

export const blastBeats: { id: string; title: string; body: string; photo?: Photo }[] = [
  {
    id: "problem",
    title: "Problem",
    body: "Visually impaired sprinters usually need a sighted guide to stay in lane. That limits independent training.",
  },
  {
    id: "vision",
    title: "How the Pi sees the lane",
    body: "OpenCV on a Raspberry Pi reads the painted lines and judges whether the runner is drifting off the middle.",
  },
  {
    id: "audio",
    title: "Directional audio cue",
    body: "Silent while the runner holds the straight line. Stray off it and a left or right beep steers them back, with no second person on the track.",
    photo: photos.blastTest,
  },
  {
    id: "gold",
    title: "iDRIVE 2024 Gold",
    body: "Final-year diploma project, UTHM, 15 July 2024. Gold medal and Top 5 Best Project that aids the blind. Team: Muhammad Firdaus, Iskandar Dzulkarnain bin Abdullah, Auji Amalin binti Adam, Shelena Soosay Nathan.",
    photo: photos.top5,
  },
];

/** Collage beside "More campus and community". */
export const also = [photos.ministry, photos.inspirasi, photos.meeting, photos.appointment];

export const quote = {
  text: "This isn’t the finish line. It’s the start of a harder race.",
  source: "Graduate representative speech, 6 December 2025",
};

export type Checkpoint = {
  id: string;
  mark: string;
  title: string;
  meta: string;
  photo: Photo | null;
  link?: { href: string; label: string };
  bg?: "kluang";
};

export const timeline: Checkpoint[] = [
  {
    id: "kluang",
    mark: "CP 01",
    title: "SMK Sultan Abdul Jalil",
    meta: "Kluang, Johor · SPM 8A. UTHM was the first choice.",
    photo: photos.spm,
    bg: "kluang",
  },
  {
    id: "diploma",
    mark: "CP 02",
    title: "Diploma in Information Technology",
    meta: "UTHM Pagoh · CGPA 3.78 · Dean’s List every semester. Chancellor’s Award, the highest award for diploma graduates, and speaker as Diploma Graduate Representative.",
    photo: photos.stage,
    link: { href: story.youtube.href, label: "Watch the speech" },
  },
  {
    id: "idrive",
    mark: "CP 03",
    title: "iDRIVE 2024 Gold",
    meta: "Diploma final-year project B.L.A.S.T · Top 5 Best Project that aids the blind",
    photo: photos.blastTest,
  },
  {
    id: "cimb",
    mark: "CP 04",
    title: "CIMB ASEAN Scholarship 2025",
    meta: "The degree begins · 1 of 11 scholars in Asia · fully funded",
    photo: photos.cimbGroup,
  },
  {
    id: "bit",
    mark: "CP 05",
    title: "Bachelor of Information Technology with Honours",
    meta: "UTHM · since March 2025 · Year 2 · CGPA 3.66",
    photo: photos.cimbBoard,
  },
];

export const excluded = ["Tailor-Ease"] as const;
