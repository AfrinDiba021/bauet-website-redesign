export interface Faculty {
  id: string;
  name: string;
  shortName: string;
  description: string;
  departments: string[];
  programs: {
    name: string;
    degree: string;
    level: 'bachelor' | 'masters';
    credits: string;
    duration: string;
  }[];
  researchFocus: string[];
  hotline: string;
  image: string;
  imageAlt: string;
  officialUrl: string;
}

export interface AcademicProgram {
  id: string;
  level: 'undergraduate' | 'graduate';
  program: string;
  department: string;
  faculty: string;
  credits: string;
  duration: string;
  firstSemesterFee: string;
  perSemesterFee: string;
  totalCost: string;
  waiverNote?: string;
}

export interface NoticeItem {
  id: string;
  date: string;
  category: 'Notice' | 'Admission' | 'Examination' | 'Tender' | 'Career';
  title: string;
  summary: string;
  important?: boolean;
  url: string;
}

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  location: string;
  title: string;
  excerpt: string;
  image: string;
  url: string;
}

export interface ResearchItem {
  id: string;
  date: string;
  type: 'Publication' | 'Journal' | 'Conference';
  title: string;
  department: string;
  summary: string;
  image: string;
  url: string;
}

export interface AlumniStory {
  id: string;
  name: string;
  department: string;
  batch: string;
  designation: string;
  organization: string;
  achievement: string;
  quote: string;
  initials: string;
  image: string;
  currentLocation: string;
  graduationYear: number;
  publicationCount?: number;
  experienceYears?: number;
  isDemo: boolean;
}

export const UNIVERSITY_INFO = {
  name: 'Bangladesh Army University of Engineering & Technology',
  shortName: 'BAUET',
  motto: 'Knowledge & Technology',
  established: '15 January 2015',
  location: 'Qadirabad Cantonment, Dayarampur, Natore-6431, Bangladesh',
  email: 'info@bauet.ac.bd',
  registrarEmail: 'registrar@bauet.ac.bd',
  phones: {
    admission1: '+880 1708-503558',
    admission2: '+880 1708-503559',
    deputyRegistrar: '+880 1708-503510',
    registrar: '+880 1708-503503',
  },
  officialUrl: 'https://bauet.ac.bd/',
  admissionPortal: 'https://admission.bauet.ac.bd/',
  iemsPortal: 'https://iems.bauet.ac.bd/',
  journalUrl: 'http://journal.bauet.ac.bd/',
  alumniUrl: 'http://alumni.bauet.ac.bd/',
  webmailUrl: 'http://webmail.bauet.ac.bd/',
  facebookUrl: 'https://www.facebook.com/bauetqadirabad/',
  youtubeUrl: 'https://www.youtube.com/@bauetqadirabadnatore4638',
};

export const UTILITY_LINKS = [
  { label: 'Admission Helpdesk', href: '#admissions-programs', detail: '+880 1708-503558' },
  { label: 'Academic Calendar', href: 'https://bauet.ac.bd/academic/academic-calendar/', external: true },
  { label: 'Notice Board', href: '#news-notices' },
  { label: 'Student Portal (I-EMS)', href: 'https://iems.bauet.ac.bd/', external: true },
  { label: 'Faculty Portal', href: 'http://webmail.bauet.ac.bd/', external: true },
];

export const NAV_ITEMS = [
  {
    label: 'About',
    href: '#/about',
    items: [] as { label: string; href: string; desc: string; external?: boolean }[],
  },
  {
    label: 'Academics',
    href: '#/faculties',
    items: [] as { label: string; href: string; desc: string; external?: boolean }[],
  },
  {
    label: 'Admissions',
    href: '#/admission',
    items: [] as { label: string; href: string; desc: string; external?: boolean }[],
  },
  {
    label: 'Research',
    href: '#/research',
    items: [] as { label: string; href: string; desc: string; external?: boolean }[],
  },
  {
    label: 'Campus Life',
    href: '#campus-life',
    items: [
      { label: 'Campus & Architecture', href: '#campus-life', desc: 'Tranquil green campus at Qadirabad Cantonment' },
      { label: 'Residential Halls & Dining', href: '#campus-life', desc: 'Bonolata Hall, Boral Hall & campus cafeteria' },
      { label: 'Student Clubs & IEEE Branch', href: '#campus-life', desc: '14 active clubs, robotics, debate & BNCC' },
      { label: 'Events & Notice', href: '#news-notices', desc: 'Latest circulars, exams & campus announcements' },
    ],
  },
  {
    label: 'Alumni',
    href: '#/alumni',
    items: [] as { label: string; href: string; desc: string; external?: boolean }[],
  },
];

export const GLANCE_STATS = [
  {
    value: '2015',
    label: 'Established Year',
    sublabel: 'Journey commenced 15 Jan 2015',
  },
  {
    value: '12',
    label: 'Academic Departments',
    sublabel: 'Engineering, Sciences, Business & Law',
  },
  {
    value: '10',
    label: 'Academic Programs',
    sublabel: '8 Bachelor’s & 2 Master’s Degrees',
  },
  {
    value: '125+',
    label: 'Faculty Members',
    sublabel: 'Dedicated scholars & researchers',
  },
  {
    value: '4,500+',
    label: 'Students & Alumni',
    sublabel: '2,100+ currently enrolled scholars',
  },
];

export const FACULTIES: Faculty[] = [
  {
    id: 'ece',
    name: 'Faculty of Electrical & Computer Engineering',
    shortName: 'Electrical & Computer Engineering',
    description:
      'Advancing computing, artificial intelligence, embedded systems, power grids, and telecommunications through intensive laboratory research and IEEE-affiliated student innovation.',
    departments: [
      'Computer Science & Engineering (CSE)',
      'Electrical & Electronic Engineering (EEE)',
      'Information & Communication Engineering (ICE)',
    ],
    programs: [
      { name: 'B.Sc. in Computer Science & Engineering', degree: 'B.Sc. (Engg.)', level: 'bachelor', credits: '163 Credits', duration: '4 Years' },
      { name: 'B.Sc. in Electrical & Electronic Engineering', degree: 'B.Sc. (Engg.)', level: 'bachelor', credits: '160 Credits', duration: '4 Years' },
      { name: 'B.Sc. in Information & Communication Engineering', degree: 'B.Sc. (Engg.)', level: 'bachelor', credits: '161 Credits', duration: '4 Years' },
    ],
    researchFocus: [
      'Deep Learning, Computer Vision & Bengali OCR',
      'Smart Grids, Renewable Energy & Power Electronics',
      'IoT, Antenna Engineering & Optical Fiber Communication',
    ],
    hotline: '+880 1734-249264 (CSE) · +880 1797-548905 (EEE)',
    image: '/images/bauet/ieee-day.jpg',
    imageAlt: 'BAUET Electrical & Computer Engineering students and IEEE Student Branch',
    officialUrl: 'https://bauet.ac.bd/cse/',
  },
  {
    id: 'cee',
    name: 'Faculty of Civil & Environmental Engineering',
    shortName: 'Civil & Environmental Engineering',
    description:
      'Training structural, geotechnical, water-resource, and transportation engineers equipped to build resilient national infrastructure and sustainable environmental systems.',
    departments: ['Civil Engineering (CE)'],
    programs: [
      { name: 'B.Sc. in Civil Engineering', degree: 'B.Sc. (Engg.)', level: 'bachelor', credits: '163 Credits', duration: '4 Years' },
    ],
    researchFocus: [
      'Structural & Retrofitting Engineering',
      'Geotechnical & Foundation Systems',
      'Water, Environmental & Waste Recycling Studies',
    ],
    hotline: '+880 1757-189515 · +880 1721-011981',
    image: '/images/bauet/campus-arch.jpg',
    imageAlt: 'BAUET permanent academic buildings and campus architecture',
    officialUrl: 'https://bauet.ac.bd/ce/',
  },
  {
    id: 'me',
    name: 'Faculty of Mechanical Engineering',
    shortName: 'Mechanical Engineering',
    description:
      'Cultivating expertise in thermal engineering, computational fluid dynamics, automation, and industrial manufacturing with dedicated workshop and lab infrastructure.',
    departments: ['Mechanical Engineering (ME)'],
    programs: [
      { name: 'B.Sc. in Mechanical Engineering', degree: 'B.Sc. (Engg.)', level: 'bachelor', credits: '164 Credits', duration: '4 Years' },
    ],
    researchFocus: [
      'Aerothermodynamics & Computational Fluid Dynamics',
      'Robotics, Automation & Mechatronic Design',
      'Materials Processing & Energy Systems',
    ],
    hotline: '+880 1739-410267 · +880 1518-939350',
    image: '/images/bauet/campus-hero.jpg',
    imageAlt: 'BAUET Qadirabad Campus academic complex',
    officialUrl: 'https://bauet.ac.bd/me/',
  },
  {
    id: 'business',
    name: 'Faculty of Business',
    shortName: 'School of Business',
    description:
      'Preparing ethical business leaders, financial analysts, and entrepreneurs grounded in modern management science, corporate governance, and green finance.',
    departments: ['Business Administration (DBA)'],
    programs: [
      { name: 'Bachelor of Business Administration (BBA)', degree: 'BBA', level: 'bachelor', credits: '126 Credits', duration: '4 Years' },
      { name: 'Master of Business Administration (MBA)', degree: 'MBA', level: 'masters', credits: 'Graduate', duration: '1 Year' },
    ],
    researchFocus: [
      'Corporate Governance & Green Financing',
      'SME Development & Supply Chain Strategy',
      'Capital Structure & Financial Inclusion',
    ],
    hotline: '+880 1723-927317 · +880 1719-733967',
    image: '/images/bauet/qac-meeting.jpeg',
    imageAlt: 'BAUET Quality Assurance Committee and academic leadership',
    officialUrl: 'https://bauet.ac.bd/dba/',
  },
  {
    id: 'law',
    name: 'Faculty of Law',
    shortName: 'Law & Justice',
    description:
      'Fostering legal scholarship, constitutional literacy, advocacy skills, and ethical jurisprudence through rigorous academic instruction and moot court engagement.',
    departments: ['Law and Justice'],
    programs: [
      { name: 'Bachelor of Laws (LL.B Honors)', degree: 'LL.B (Hons.)', level: 'bachelor', credits: '134 Credits', duration: '4 Years' },
    ],
    researchFocus: [
      'Constitutional & Administrative Law',
      'Cyber Law & Intellectual Property',
      'Human Rights & Environmental Jurisprudence',
    ],
    hotline: '+880 1570-254505 · +880 1797-718129',
    image: '/images/bauet/debate.jpg',
    imageAlt: 'BAUET Academic Council and formal academic discourse',
    officialUrl: 'https://bauet.ac.bd/law/',
  },
  {
    id: 'sh',
    name: 'Faculty of Science & Humanities',
    shortName: 'Science & Humanities',
    description:
      'Bridging foundational natural sciences, English language and literature, and social inquiry to ground engineering and professional education in critical thought.',
    departments: [
      'Department of English',
      'Mathematics, Physics, Chemistry & Sociology (Supporting)',
    ],
    programs: [
      { name: 'B.A. (Hons) in English Language & Literature', degree: 'B.A. (Hons.)', level: 'bachelor', credits: '132 Credits', duration: '4 Years' },
      { name: 'M.A. in English', degree: 'M.A.', level: 'masters', credits: 'Graduate', duration: '1 Year' },
    ],
    researchFocus: [
      'Applied Linguistics, ELT & Translation Studies',
      'Post-Colonial & Cultural Literary Criticism',
      'Applied Mathematics, Physics & Materials Chemistry',
    ],
    hotline: '+880 1708-503590 · +880 1717-813094',
    image: '/images/bauet/library-main.jpg',
    imageAlt: 'Students reading in BAUET Central Library',
    officialUrl: 'https://bauet.ac.bd/eng/',
  },
];

export const ADMISSION_WINTER_2026 = {
  isOpen: true,
  semester: 'Winter-2026',
  lastDateApplication: '06 January 2027',
  admissionTestDate: '10 January 2027 (Sunday)',
  testTime: '11:00 AM – 12:00 PM',
  venue: 'BAUET Campus, Qadirabad Cantonment, Natore',
  resultDate: '12 January 2027',
  applicationFee: 'Tk. 715 (Tk. 700 + bKash Charge)',
  portalUrl: 'https://admission.bauet.ac.bd/',
  noticeUrl: 'https://bauet.ac.bd/admission/admission-information/',
};

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'ce',
    level: 'undergraduate',
    program: 'B.Sc. in Civil Engineering (CE)',
    department: 'Dept. of Civil Engineering',
    faculty: 'Civil & Environmental Engineering',
    credits: '163 Cr',
    duration: '4 Years',
    firstSemesterFee: 'Tk. 91,200',
    perSemesterFee: 'Tk. 78,400',
    totalCost: 'Tk. 6,40,000',
    waiverNote: 'After 20% special tuition waiver',
  },
  {
    id: 'cse',
    level: 'undergraduate',
    program: 'B.Sc. in Computer Science & Engineering (CSE)',
    department: 'Dept. of CSE',
    faculty: 'Electrical & Computer Engineering',
    credits: '163 Cr',
    duration: '4 Years',
    firstSemesterFee: 'Tk. 98,000',
    perSemesterFee: 'Tk. 86,000',
    totalCost: 'Tk. 7,00,000',
  },
  {
    id: 'eee',
    level: 'undergraduate',
    program: 'B.Sc. in Electrical & Electronic Engineering (EEE)',
    department: 'Dept. of EEE',
    faculty: 'Electrical & Computer Engineering',
    credits: '160 Cr',
    duration: '4 Years',
    firstSemesterFee: 'Tk. 91,200',
    perSemesterFee: 'Tk. 78,400',
    totalCost: 'Tk. 6,40,000',
    waiverNote: 'After 20% special tuition waiver',
  },
  {
    id: 'ice',
    level: 'undergraduate',
    program: 'B.Sc. in Information & Communication Engineering (ICE)',
    department: 'Dept. of ICE',
    faculty: 'Electrical & Computer Engineering',
    credits: '161 Cr',
    duration: '4 Years',
    firstSemesterFee: 'Tk. 91,200',
    perSemesterFee: 'Tk. 78,400',
    totalCost: 'Tk. 6,40,000',
    waiverNote: 'After 20% special tuition waiver',
  },
  {
    id: 'me',
    level: 'undergraduate',
    program: 'B.Sc. in Mechanical Engineering (ME)',
    department: 'Dept. of Mechanical Engineering',
    faculty: 'Mechanical Engineering',
    credits: '164 Cr',
    duration: '4 Years',
    firstSemesterFee: 'Tk. 84,400',
    perSemesterFee: 'Tk. 70,800',
    totalCost: 'Tk. 5,80,000',
    waiverNote: 'After 40% special tuition waiver',
  },
  {
    id: 'bba',
    level: 'undergraduate',
    program: 'Bachelor of Business Administration (BBA)',
    department: 'Dept. of Business Administration',
    faculty: 'Faculty of Business',
    credits: '126 Cr',
    duration: '4 Years',
    firstSemesterFee: 'Tk. 60,625',
    perSemesterFee: 'Tk. 55,625',
    totalCost: 'Tk. 4,50,000',
  },
  {
    id: 'eng',
    level: 'undergraduate',
    program: 'B.A. (Hons) in English Language & Literature',
    department: 'Dept. of English',
    faculty: 'Science & Humanities',
    credits: '132 Cr',
    duration: '4 Years',
    firstSemesterFee: 'Tk. 48,125',
    perSemesterFee: 'Tk. 43,125',
    totalCost: 'Tk. 3,50,000',
  },
  {
    id: 'llb',
    level: 'undergraduate',
    program: 'LL.B (Hons) in Law and Justice',
    department: 'Dept. of Law & Justice',
    faculty: 'Faculty of Law',
    credits: '134 Cr',
    duration: '4 Years',
    firstSemesterFee: 'Tk. 66,875',
    perSemesterFee: 'Tk. 61,875',
    totalCost: 'Tk. 5,00,000',
  },
  {
    id: 'mba',
    level: 'graduate',
    program: 'Master of Business Administration (MBA)',
    department: 'Dept. of Business Administration',
    faculty: 'Faculty of Business',
    credits: 'Graduate',
    duration: '1 Year',
    firstSemesterFee: 'Tk. 55,000',
    perSemesterFee: 'Tk. 40,000',
    totalCost: 'Tk. 95,000',
  },
  {
    id: 'ma-eng',
    level: 'graduate',
    program: 'M.A. in English',
    department: 'Dept. of English',
    faculty: 'Science & Humanities',
    credits: 'Graduate',
    duration: '1 Year',
    firstSemesterFee: 'Tk. 55,000',
    perSemesterFee: 'Tk. 40,000',
    totalCost: 'Tk. 95,000',
  },
];

export const SCHOLARSHIPS = [
  { category: 'Special Waiver — B.Sc. in Mechanical Engineering (ME)', benefit: '40% Tuition Fee Waiver' },
  { category: 'Special Waiver — B.Sc. in CE, EEE & ICE', benefit: '20% Tuition Fee Waiver' },
  { category: 'Meritorious, Economically Disadvantaged & Special Categories', benefit: 'Up to 100% Waiver' },
  { category: 'Golden GPA 5.00 in Both SSC & HSC', benefit: 'Tk. 25,000/- Scholarship' },
  { category: 'Siblings Enrolled at BAUET (Younger Sibling)', benefit: '25% Tuition Waiver' },
  { category: 'Children / Spouse of Bangladesh Army Personnel', benefit: '10% Tuition Waiver' },
];

export const VC_MESSAGE = {
  name: 'Brig Gen S M Lutfor Rahman',
  designation: 'Vice Chancellor (5th Vice Chancellor, Serving since 22 July 2025)',
  portrait: '/images/bauet/vc-portrait.jpg',
  excerpt:
    'Our 2,100+ students are engaged in eight disciplined bachelor’s and two master’s degree programs which foster curiosity, critical thinking, innovation, and professional excellence. Here excellence is nurtured, pursued, and celebrated.',
  fullParagraphs: [
    'Welcome to Bangladesh Army University of Engineering & Technology (BAUET). I take the privilege to express my deepest feeling of gratitude to Almighty for providing me the opportunity to serve as the 5th Vice Chancellor of this prestigious university.',
    'Bangladesh Army University of Engineering & Technology (BAUET), Natore is a renowned private university marked by steady institutional progress. The university provides high-quality education and research to address both local and global challenges, forging ahead with new academic initiatives.',
    'Our 2,100+ students are engaged in 08 different disciplined bachelor’s degree and 02 master’s degree programs which foster curiosity, critical thinking, innovation, and professional excellence. Here excellence is nurtured, pursued, and celebrated as we work to place BAUET among the leading universities.',
    'BAUET’s academic and career opportunities are balanced with a serene residential campus lifestyle that is unique among private universities in Bangladesh—housing sports, cultural, and technical clubs that work together with dedicated teaching and scholarships to transform BAUET into a true “Centre of Excellence.”',
  ],
  officialUrl: 'https://bauet.ac.bd/message/brig-gen-md-mizanuzzaman/',
};

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'spicson-2026',
    date: '13–14 Aug 2026',
    type: 'Conference',
    title: 'SPICSON 2026 — IEEE International Conference on Signal Processing, Information, Communication & Systems',
    department: 'Hosted by BAUET · Jointly with IEEE Bangladesh Section & IEEE SPS Chapter',
    summary:
      'International peer-reviewed engineering conference hosted at BAUET Qadirabad Cantonment, bringing researchers together across AI, communications, signal processing, and autonomous systems.',
    image: '/images/bauet/ieee-conf.png',
    url: 'https://bauet.ac.bd/sliders/ieee-international-conference-2026/',
  },
  {
    id: 'bauet-journal',
    date: 'Volume 6, Issue 1 · 2026',
    type: 'Journal',
    title: 'BAUET Journal (ISSN: 2521-5256) — Multi-Disciplinary Peer-Reviewed International Journal',
    department: 'Editor-in-Chief: Brig Gen S M Lutfor Rahman · APC Free',
    summary:
      'DOI-indexed international publication accepting original manuscripts across Engineering & Technology, Pure & Applied Sciences, Business, Law, Social Sciences, and Literature.',
    image: '/images/bauet/elibrary.jpg',
    url: 'http://journal.bauet.ac.bd/',
  },
  {
    id: 'covid-cnn',
    date: 'Faculty Research',
    type: 'Publication',
    title: 'COVID-19 Detection from Chest X-Ray Image using Deep Convolutional Neural Network',
    department: 'Dept. of CSE · Medical Image Processing & Deep Learning',
    summary:
      'Automated radiographic diagnostic modeling applying convolutional architectures to assist rapid clinical screening.',
    image: '/images/bauet/research-covid.jpg',
    url: 'https://bauet.ac.bd/covid-19-detection-from-chest-x-ray-image-using-deep-convolutional-neural-network/',
  },
  {
    id: 'bengali-ocr',
    date: 'Faculty Research',
    type: 'Publication',
    title: 'High Performance Optical Character Recognition (OCR) Software for Digitizing Bengali Literature',
    department: 'Dept. of CSE · Pattern Recognition & NLP',
    summary:
      'Character segmentation and optical recognition pipeline engineered to preserve and digitize Bengali archival manuscripts.',
    image: '/images/bauet/research-ocr.jpg',
    url: 'https://bauet.ac.bd/high-performance-optical-character-recognition-ocr-software-for-digitizing-bengali-literature/',
  },
  {
    id: 'eeg-cnn',
    date: 'Faculty Research',
    type: 'Publication',
    title: 'Emotion Recognition from EEG Signal using Convolutional Neural Network',
    department: 'Dept. of EEE & CSE · Biomedical Signal Processing',
    summary:
      'Neuro-signal feature extraction and affective state classification from multi-channel electroencephalography recordings.',
    image: '/images/bauet/research-eeg.png',
    url: 'https://bauet.ac.bd/emotion-recognition-from-eeg-signal-using-convolutional-neural-network/',
  },
];

export const CAMPUS_HIGHLIGHTS = [
  {
    id: 'architecture',
    title: 'Qadirabad Permanent Campus',
    subtitle: 'Tranquil brick-and-green campus within Qadirabad Cantonment, Natore',
    image: '/images/bauet/campus-arch.jpg',
    span: 'lg:col-span-7 lg:row-span-2',
    aspect: 'aspect-[16/10] lg:aspect-auto lg:h-full',
    url: 'https://bauet.ac.bd/about/about-us/',
  },
  {
    id: 'library',
    title: 'BAUET Central Library',
    subtitle: '15,095+ books, ACM digital journal access & UDL e-resources',
    image: '/images/bauet/library-main.jpg',
    span: 'lg:col-span-5',
    aspect: 'aspect-[16/10]',
    url: 'https://bauet.ac.bd/bauet-central-library/',
  },
  {
    id: 'halls',
    title: '100% Residential Halls',
    subtitle: 'Bonolata Hall & Boral Hall with broadband Wi-Fi & 24/7 security',
    image: '/images/bauet/hostel.jpg',
    span: 'lg:col-span-5',
    aspect: 'aspect-[16/10]',
    url: 'https://bauet.ac.bd/hall-male-female/',
  },
  {
    id: 'parade',
    title: 'Disciplined Campus Culture',
    subtitle: 'BNCC, 14 student clubs, Robotics & IEEE Student Branch',
    image: '/images/bauet/campus-eng.jpg',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
    url: 'https://bauet.ac.bd/facilities/students-clubs/',
  },
  {
    id: 'cafeteria',
    title: 'Cafeteria & Student Commons',
    subtitle: 'Hygienic on-campus dining, bank & stationery hub',
    image: '/images/bauet/cafe.jpg',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
    url: 'https://bauet.ac.bd/cafeteria/',
  },
  {
    id: 'cultural',
    title: 'Cultural & Athletic Life',
    subtitle: 'Annual cultural festivals, national sports & transport fleet',
    image: '/images/bauet/cultural.jpg',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
    url: 'https://bauet.ac.bd/cultural-function/',
  },
];

export const FEATURED_NEWS: NewsItem[] = [
  {
    id: 'sports-achievement-2026',
    date: '24 Nov 2026',
    category: 'Student Achievement',
    location: 'National Judo Championship, Dhaka',
    title: 'BAUET Student Wins Medal at 41st National Judo Championship 2026',
    excerpt:
      'BAUET athlete earns national podium recognition at the 41st National Judo Championship 2026, highlighting the university’s commitment to collegiate athletics.',
    image: '/images/bauet/sports-win.jpeg',
    url: 'https://bauet.ac.bd/%e0%a6%ac%e0%a6%be%e0%a6%89%e0%a6%af%e0%a6%bc%e0%a7%87%e0%a6%9f-%e0%a6%b6%e0%a6%bf%e0%a6%95%e0%a7%8d%e0%a6%b7%e0%a6%be%e0%a6%b0%e0%a7%8d%e0%a6%a5%e0%a7%80%e0%a6%b0-%e0%a6%9c%e0%a6%be%e0%a6%a4%e0%a7%80/',
  },
  {
    id: 'armed-forces-day-2026',
    date: '21 Nov 2026',
    category: 'Campus Event',
    location: 'BAUET Campus, Qadirabad',
    title: 'Armed Forces Day Observed with Ceremonial Tribute at BAUET',
    excerpt:
      'Vice Chancellor Brig Gen S M Lutfor Rahman, faculty members, and officials pay tribute with solemn campus ceremonies marking Armed Forces Day.',
    image: '/images/bauet/armed-forces-day.jpeg',
    url: 'https://bauet.ac.bd/%e0%a6%ac%e0%a6%be%e0%a6%89%e0%a6%af%e0%a6%bc%e0%a7%87%e0%a6%9f%e0%a7%87-%e0%a6%b8%e0%a6%b6%e0%a6%b8%e0%a7%8d%e0%a6%a4%e0%a7%8d%e0%a6%b0-%e0%a6%ac%e0%a6%be%e0%a6%b9%e0%a6%bf%e0%a6%a8%e0%a7%80-2/',
  },
  {
    id: 'founder-vc-visit-2026',
    date: '13 Nov 2026',
    category: 'Institutional Heritage',
    location: 'Qadirabad Cantonment, Natore',
    title: 'Founding Vice Chancellor Brig Gen A H M Shahidullah (Retd) Visits BAUET',
    excerpt:
      'Founding VC Brig Gen Engr A H M Shahidullah, psc (Retd) visited Qadirabad campus and met with current Vice Chancellor Brig Gen S M Lutfor Rahman.',
    image: '/images/bauet/founder-visit.jpeg',
    url: 'https://bauet.ac.bd/%e0%a6%ac%e0%a6%be%e0%a6%89%e0%a6%af%e0%a6%bc%e0%a7%87%e0%a6%9f-%e0%a6%95%e0%a7%8d%e0%a6%af%e0%a6%be%e0%a6%ae%e0%a7%8d%e0%a6%aa%e0%a6%be%e0%a6%b8-%e0%a6%aa%e0%a6%b0%e0%a6%bf%e0%a6%a6%e0%a6%b0%e0%a7%8d/',
  },
  {
    id: 'solidarity-day-2026',
    date: '08 Nov 2026',
    category: 'Campus Event',
    location: 'BAUET Auditorium, Natore',
    title: 'National Revolution and Solidarity Day 2026 Observed at BAUET',
    excerpt:
      'Faculty, officers, and students gathered at BAUET Qadirabad campus to commemorate National Revolution and Solidarity Day 2026.',
    image: '/images/bauet/campus-event3.jpeg',
    url: 'https://bauet.ac.bd/%e0%a6%ac%e0%a6%be%e0%a6%89%e0%a6%af%e0%a6%bc%e0%a7%87%e0%a6%9f%e0%a7%87-%e0%a6%9c%e0%a6%be%e0%a6%a4%e0%a7%80%e0%a6%af%e0%a6%bc-%e0%a6%ac%e0%a6%bf%e0%a6%aa%e0%a7%8d%e0%a6%b2%e0%a6%ac-%e0%a6%93/',
  },
  {
    id: 'qac-meeting-6',
    date: '13 Oct 2026',
    category: 'Quality Assurance',
    location: 'BAUET Conference Hall, Natore',
    title: '6th Quality Assurance Committee (IQAC) Meeting Held at BAUET',
    excerpt:
      'Chaired by Vice Chancellor Brig Gen S M Lutfor Rahman, the 6th QAC meeting reviewed academic accreditation and institutional quality initiatives.',
    image: '/images/bauet/qac-meeting.jpeg',
    url: 'https://bauet.ac.bd/sliders/6th-quality-assurance-committee-meeting/',
  },
  {
    id: 'academic-council-29',
    date: '12 Oct 2026',
    category: 'Academic Governance',
    location: 'BAUET Conference Hall, Natore',
    title: '29th Academic Council Meeting Chaired by the Vice Chancellor',
    excerpt:
      'University leadership, deans, and academic council members reviewed curriculum updates, lab modernization, and Winter-2026 academic preparedness.',
    image: '/images/bauet/debate.jpg',
    url: 'https://bauet.ac.bd/sliders/29th-academic-council-meeting/',
  },
  {
    id: 'ieee-day-2026',
    date: '06 Oct 2026',
    category: 'Technical Society',
    location: 'BAUET Plaza, Qadirabad',
    title: 'IEEE Day 2026 Celebrated by IEEE BAUET Student Branch',
    excerpt:
      'Students and faculty from ECE disciplines marked IEEE Day 2026 at BAUET Plaza with technical recognition and student innovation.',
    image: '/images/bauet/ieee-pic.jpg',
    url: 'https://bauet.ac.bd/ieee-student-branch/',
  },
  {
    id: 'finance-committee-27',
    date: '30 Sep 2026',
    category: 'Administration',
    location: 'BAUET Conference Hall, Natore',
    title: '27th Finance Committee Meeting 2026 Convened at BAUET',
    excerpt:
      'The 27th Finance Committee reviewed annual academic infrastructure budgets, laboratory procurement, and student scholarship allocations.',
    image: '/images/bauet/spicson.jpeg',
    url: 'https://bauet.ac.bd/sliders/21st-fc-meeting/',
  },
  {
    id: 'spicson-2026-event',
    date: '14 Aug 2026',
    category: 'International Conference',
    location: 'BAUET Campus, Qadirabad',
    title: 'SPICSON 2026 — IEEE International Conference Hosted at BAUET',
    excerpt:
      'Two-day IEEE International Conference on Signal Processing, Information, Communication & Systems hosted jointly with IEEE Bangladesh Section.',
    image: '/images/bauet/ieee-conf.png',
    url: 'https://bauet.ac.bd/sliders/closing-ceremony-of-spicson-2026/',
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    date: '27 Nov 2026',
    category: 'Tender',
    title: 'Request for Quotation (RFQ) for American Concrete Institute (ACI) Journal',
    summary: 'Procurement notice for Central Library and Civil Engineering technical periodicals.',
    important: true,
    url: 'https://bauet.ac.bd/request-for-quotation-rfq-for-american-concrete-institute-aci-journal/',
  },
  {
    id: 'n2',
    date: '24 Nov 2026',
    category: 'Career',
    title: 'Recruitment (Lecturer) Circular 2026 at BAUET',
    summary: 'Applications invited for Lecturer positions across designated academic departments.',
    important: true,
    url: 'https://bauet.ac.bd/recruitment-lecturer-circular-2026-at-bauet/',
  },
  {
    id: 'n3',
    date: '24 Nov 2026',
    category: 'Tender',
    title: 'Time Extension Notice: Retrofitting of Academic Buildings (Panorama & Nexus)',
    summary: 'Updated tender submission timeline for Panorama & Nexus academic building works.',
    url: 'https://bauet.ac.bd/time-extension-notice-for-tender-notice-works-for-retrofitting-of-academic-building-panorama-and-nexus/',
  },
  {
    id: 'n4',
    date: '12 Nov 2026',
    category: 'Tender',
    title: 'Purchase of Lab Equipment (CE, CSE, EEE, ICE, ME, Physics) & Central Library Books',
    summary: 'Tender IDs 2026-27/05 through 2026-27/11 for laboratory expansion and academic books.',
    url: 'https://bauet.ac.bd/invitation-to-tender-notice-purchase-for-supply-of-academic-books-for-central-library-tender-id-2026-27-11/',
  },
  {
    id: 'n5',
    date: '05 Nov 2026',
    category: 'Examination',
    title: 'Summer-2026 Semester Final Examination Routine',
    summary: 'Official department-wise examination schedule published by Office of the Controller of Examinations.',
    important: true,
    url: 'https://bauet.ac.bd/summer-2026-semester-final-examination-routine/',
  },
  {
    id: 'n6',
    date: '29 Oct 2026',
    category: 'Examination',
    title: 'Notice on Preparatory Leave for Summer-2026 Semester',
    summary: 'Academic schedule notice outlining preparatory leave prior to Summer-2026 final examinations.',
    url: 'https://bauet.ac.bd/notice-on-preparatory-leave-for-summer-2026-semester/',
  },
  {
    id: 'n7',
    date: '27 Oct 2026',
    category: 'Examination',
    title: 'Notice on Summer-2026 Semester Examinations and Fee Payment',
    summary: 'Guidelines regarding semester examination registration and fee settlement deadlines.',
    url: 'https://bauet.ac.bd/notice-on-summer-2026-semester-examinations-and-fee-payment/',
  },
  {
    id: 'n8',
    date: '17 Oct 2026',
    category: 'Examination',
    title: 'Notice on Fee and Hall Dues Clearance Before Admit Card Download',
    summary: 'Students are advised to complete tuition and residential hall dues clearance prior to admit card issuance.',
    url: 'https://bauet.ac.bd/notice-on-fee-and-hall-dues-clearance-before-admit-card-download/',
  },
  {
    id: 'n9',
    date: '13 Oct 2026',
    category: 'Notice',
    title: 'Notice on the Occasion of Sharadiya Durga Puja',
    summary: 'Official university holiday schedule on the occasion of Sharadiya Durga Puja.',
    url: 'https://bauet.ac.bd/notice-on-the-occasion-of-sharadiya-durga-puja/',
  },
  {
    id: 'n10',
    date: '20 Sep 2026',
    category: 'Notice',
    title: 'Guidelines on Safe Travel on Public Transports',
    summary: 'Student safety advisory issued by the university administration.',
    url: 'https://bauet.ac.bd/guidelines-on-safe-travel-on-public-transports/',
  },
  {
    id: 'n11',
    date: '16 Sep 2026',
    category: 'Notice',
    title: 'Holiday Notice on account of Fateha-e-Yazdaham',
    summary: 'University holiday circular in observance of Fateha-e-Yazdaham.',
    url: 'https://bauet.ac.bd/holiday-notice-on-account-of-fateha-e-yazdaham/',
  },
  {
    id: 'n12',
    date: '30 Aug 2026',
    category: 'Examination',
    title: 'Notice Regarding Summer-2026 Midterm Exams and Break',
    summary: 'Midterm examination timetable and subsequent semester break schedule for Summer-2026.',
    url: 'https://bauet.ac.bd/notice-regarding-summer-2026-midterm-exams-and-break/',
  },
  {
    id: 'n13',
    date: '25 Aug 2026',
    category: 'Admission',
    title: 'Admission Notice for Winter-2026 Semester (Undergraduate & Graduate)',
    summary: 'Last date of application 06 January 2027; Admission Test on 10 January 2027 at BAUET Campus.',
    important: true,
    url: 'https://bauet.ac.bd/admission-notice-for-winter-2026/',
  },
  {
    id: 'n14',
    date: '29 Jul 2026',
    category: 'Examination',
    title: 'Referred/Improvement/Backlog Examinations Routine for Winter-2025',
    summary: 'Published schedule for Winter-2025 referred, improvement, and backlog examinations.',
    url: 'https://bauet.ac.bd/referred-improvement-backlog-examinations-routine-for-winter-2025/',
  },
  {
    id: 'n15',
    date: '16 Jul 2026',
    category: 'Examination',
    title: 'Notice Regarding Eligibility for Participation in Summer-2026 Final Examinations',
    summary: 'Attendance and academic eligibility criteria for Summer-2026 final examinations.',
    url: 'https://bauet.ac.bd/notice-regarding-eligibility-for-participation-in-the-summer-2026-semester-final-examinations/',
  },
  {
    id: 'n16',
    date: '12 Jul 2026',
    category: 'Admission',
    title: 'Admission Test Result of Summer-2026',
    summary: 'Merit and waiting list publication for the Summer-2026 undergraduate admission test.',
    url: 'https://bauet.ac.bd/admission-test-result-of-summer-2026/',
  },
  {
    id: 'n17',
    date: '09 Jul 2026',
    category: 'Examination',
    title: 'Notice for Winter-2025 Referred/Improvement/Backlog Examinations',
    summary: 'Registration and eligibility instructions for Winter-2025 supplementary exams.',
    url: 'https://bauet.ac.bd/notice-for-winter-2025-referred-improvement-backlog-examinations/',
  },
  {
    id: 'n18',
    date: '13 May 2026',
    category: 'Examination',
    title: 'Revised (18.05.2026) Routine: Final Examination of Winter-2025',
    summary: 'Updated final examination schedule for the Winter-2025 semester.',
    url: 'https://bauet.ac.bd/routine-final-examination-of-winter-2025/',
  },
];

// Clearly marked demonstration profiles since alumni.bauet.ac.bd is currently under construction
const demoPublicationCounts = [12, 8, 6, 4, 10, 5, 3, 7, 9, 2];
const demoExperienceYears = [6, 4, 5, 3, 2, 3, 2, 2, 1, 1];

export const ALUMNI_DEMO_STORIES: AlumniStory[] = [
  {
    id: 'al-1',
    name: 'Engr. Farhan Sadik Chowdhury',
    department: 'Dept. of Computer Science & Engineering',
    batch: 'Batch 01 (2015–2019)',
    designation: 'Senior Software Architect',
    organization: 'Enterprise Cloud Systems, Dhaka',
    achievement: 'Led national-scale distributed financial infrastructure serving over 4 million active users.',
    quote:
      'The residential discipline at Qadirabad Cantonment and rigorous foundational coursework in CSE taught me how to engineer systems under real-world pressure.',
    initials: 'FC',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Dhaka, Bangladesh',
    graduationYear: 2019,
    isDemo: true,
  },
  {
    id: 'al-2',
    name: 'Engr. Nusrat Jahan Mim',
    department: 'Dept. of Civil Engineering',
    batch: 'Batch 03 (2017–2021)',
    designation: 'Structural Design Engineer',
    organization: 'National Infrastructure Consultancy',
    achievement: 'Contributed to seismic retrofitting and bridge structural analysis across Northern Bangladesh.',
    quote:
      'Our faculty mentors in Civil Engineering bridged textbook mechanics with field testing from day one, giving us confidence on major national sites.',
    initials: 'NM',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Dhaka, Bangladesh',
    graduationYear: 2021,
    isDemo: true,
  },
  {
    id: 'al-3',
    name: 'Engr. Tanvir Ahmed Rashed',
    department: 'Dept. of Electrical & Electronic Engineering',
    batch: 'Batch 02 (2016–2020)',
    designation: 'Power Grid Automation Specialist',
    organization: 'Grid Modernization & Renewable Energy Sector',
    achievement: 'Designed automated substation protection relays and solar microgrid telemetry deployments.',
    quote:
      'Leading projects in the BAUET IEEE Student Branch sparked my career in renewable grid engineering and applied power electronics.',
    initials: 'TR',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Rajshahi, Bangladesh',
    graduationYear: 2020,
    isDemo: true,
  },
  {
    id: 'al-4',
    name: 'Engr. Rafiul Karim',
    department: 'Dept. of Mechanical Engineering',
    batch: 'Batch 04 (2018–2022)',
    designation: 'Manufacturing Systems Engineer',
    organization: 'Demo profile · Manufacturing sector',
    achievement: 'Demo alumni profile for directory layout preview.',
    quote: 'Demo profile content for the BAUET alumni directory.',
    initials: 'RK',
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Dhaka, Bangladesh',
    graduationYear: 2022,
    isDemo: true,
  },
  {
    id: 'al-5',
    name: 'Engr. Sadia Islam',
    department: 'Dept. of Information & Communication Engineering',
    batch: 'Batch 05 (2019–2023)',
    designation: 'Network Security Analyst',
    organization: 'Demo profile · Information technology',
    achievement: 'Demo alumni profile for directory layout preview.',
    quote: 'Demo profile content for the BAUET alumni directory.',
    initials: 'SI',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Rajshahi, Bangladesh',
    graduationYear: 2023,
    isDemo: true,
  },
  {
    id: 'al-6',
    name: 'Engr. Mahmudul Hasan',
    department: 'Dept. of Computer Science & Engineering',
    batch: 'Batch 05 (2019–2023)',
    designation: 'Software Engineer',
    organization: 'Demo profile · Software industry',
    achievement: 'Demo alumni profile for directory layout preview.',
    quote: 'Demo profile content for the BAUET alumni directory.',
    initials: 'MH',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Dhaka, Bangladesh',
    graduationYear: 2023,
    isDemo: true,
  },
  {
    id: 'al-7',
    name: 'Nabila Sultana',
    department: 'Dept. of Business Administration',
    batch: 'Batch 06 (2020–2024)',
    designation: 'Financial Planning Associate',
    organization: 'Demo profile · Finance sector',
    achievement: 'Demo alumni profile for directory layout preview.',
    quote: 'Demo profile content for the BAUET alumni directory.',
    initials: 'NS',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Natore, Bangladesh',
    graduationYear: 2024,
    isDemo: true,
  },
  {
    id: 'al-8',
    name: 'Engr. Shafiq Ahmed',
    department: 'Dept. of Civil Engineering',
    batch: 'Batch 06 (2020–2024)',
    designation: 'Site Project Engineer',
    organization: 'Demo profile · Infrastructure sector',
    achievement: 'Demo alumni profile for directory layout preview.',
    quote: 'Demo profile content for the BAUET alumni directory.',
    initials: 'SA',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Natore, Bangladesh',
    graduationYear: 2024,
    isDemo: true,
  },
  {
    id: 'al-9',
    name: 'Farzana Akter',
    department: 'Dept. of Law',
    batch: 'Batch 07 (2021–2025)',
    designation: 'Legal Research Associate',
    organization: 'Demo profile · Legal services',
    achievement: 'Demo alumni profile for directory layout preview.',
    quote: 'Demo profile content for the BAUET alumni directory.',
    initials: 'FA',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Dhaka, Bangladesh',
    graduationYear: 2025,
    isDemo: true,
  },
  {
    id: 'al-10',
    name: 'Engr. Omar Faruq',
    department: 'Dept. of Electrical & Electronic Engineering',
    batch: 'Batch 07 (2021–2025)',
    designation: 'Power Systems Engineer',
    organization: 'Demo profile · Energy sector',
    achievement: 'Demo alumni profile for directory layout preview.',
    quote: 'Demo profile content for the BAUET alumni directory.',
    initials: 'OF',
    image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Chattogram, Bangladesh',
    graduationYear: 2025,
    isDemo: true,
  },
  {
    id: 'al-11',
    name: 'Engr. Arif Mahmud',
    department: 'Dept. of Computer Science & Engineering',
    batch: 'Batch 08 (2022–2026)',
    designation: 'Backend Software Developer',
    organization: 'Technology sector',
    achievement: 'Sample alumni profile.',
    quote: 'Sample alumni directory content.',
    initials: 'AM',
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Dhaka, Bangladesh',
    graduationYear: 2026,
    isDemo: true,
  },
  {
    id: 'al-12',
    name: 'Maliha Karim',
    department: 'Dept. of Business Administration',
    batch: 'Batch 08 (2022–2026)',
    designation: 'Business Operations Associate',
    organization: 'Business sector',
    achievement: 'Sample alumni profile.',
    quote: 'Sample alumni directory content.',
    initials: 'MK',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Natore, Bangladesh',
    graduationYear: 2026,
    isDemo: true,
  },
  {
    id: 'al-13',
    name: 'Engr. Faisal Ahmed',
    department: 'Dept. of Electrical & Electronic Engineering',
    batch: 'Batch 04 (2018–2022)',
    designation: 'Electrical Design Engineer',
    organization: 'Engineering sector',
    achievement: 'Sample alumni profile.',
    quote: 'Sample alumni directory content.',
    initials: 'FA',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Rajshahi, Bangladesh',
    graduationYear: 2022,
    isDemo: true,
  },
  {
    id: 'al-14',
    name: 'Jannatul Ferdous',
    department: 'Dept. of Civil Engineering',
    batch: 'Batch 05 (2019–2023)',
    designation: 'Assistant Project Engineer',
    organization: 'Infrastructure sector',
    achievement: 'Sample alumni profile.',
    quote: 'Sample alumni directory content.',
    initials: 'JF',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Dhaka, Bangladesh',
    graduationYear: 2023,
    isDemo: true,
  },
  {
    id: 'al-15',
    name: 'Engr. Zubair Hossain',
    department: 'Dept. of Mechanical Engineering',
    batch: 'Batch 06 (2020–2024)',
    designation: 'Production Engineer',
    organization: 'Manufacturing sector',
    achievement: 'Sample alumni profile.',
    quote: 'Sample alumni directory content.',
    initials: 'ZH',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Chattogram, Bangladesh',
    graduationYear: 2024,
    isDemo: true,
  },
  {
    id: 'al-16',
    name: 'Samia Noor',
    department: 'Dept. of Information & Communication Engineering',
    batch: 'Batch 06 (2020–2024)',
    designation: 'Telecommunications Engineer',
    organization: 'Telecommunications sector',
    achievement: 'Sample alumni profile.',
    quote: 'Sample alumni directory content.',
    initials: 'SN',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Dhaka, Bangladesh',
    graduationYear: 2024,
    isDemo: true,
  },
  {
    id: 'al-17',
    name: 'Engr. Anik Sarker',
    department: 'Dept. of Computer Science & Engineering',
    batch: 'Batch 07 (2021–2025)',
    designation: 'Software Quality Engineer',
    organization: 'Technology sector',
    achievement: 'Sample alumni profile.',
    quote: 'Sample alumni directory content.',
    initials: 'AS',
    image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Rajshahi, Bangladesh',
    graduationYear: 2025,
    isDemo: true,
  },
  {
    id: 'al-18',
    name: 'Tasnia Ahmed',
    department: 'Dept. of Law',
    batch: 'Batch 07 (2021–2025)',
    designation: 'Legal Research Assistant',
    organization: 'Legal services',
    achievement: 'Sample alumni profile.',
    quote: 'Sample alumni directory content.',
    initials: 'TA',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Dhaka, Bangladesh',
    graduationYear: 2025,
    isDemo: true,
  },
  {
    id: 'al-19',
    name: 'Engr. Nayeem Rahman',
    department: 'Dept. of Electrical & Electronic Engineering',
    batch: 'Batch 08 (2022–2026)',
    designation: 'Junior Power Systems Engineer',
    organization: 'Energy sector',
    achievement: 'Sample alumni profile.',
    quote: 'Sample alumni directory content.',
    initials: 'NR',
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Natore, Bangladesh',
    graduationYear: 2026,
    isDemo: true,
  },
  {
    id: 'al-20',
    name: 'Rukaiya Islam',
    department: 'Dept. of Business Administration',
    batch: 'Batch 08 (2022–2026)',
    designation: 'Marketing Analyst',
    organization: 'Business sector',
    achievement: 'Sample alumni profile.',
    quote: 'Sample alumni directory content.',
    initials: 'RI',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&h=1100&q=85',
    currentLocation: 'Dhaka, Bangladesh',
    graduationYear: 2026,
    isDemo: true,
  },
].map((person, index) => ({
  ...person,
  publicationCount: demoPublicationCounts[index % demoPublicationCounts.length],
  experienceYears: demoExperienceYears[index % demoExperienceYears.length],
}));
