export interface HistoryMilestone {
  date: string;
  title: string;
  description: string;
}

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    date: '22 Sep 2014',
    title: 'Initial Proposal to UGC',
    description:
      'Bangladesh Army Headquarters (AHQ) dispatched the formal establishment proposal to the University Grants Commission (UGC).',
  },
  {
    date: '30 Sep 2014',
    title: 'AHQ Decision & ECSME Mandate',
    description:
      'Decision taken at AHQ to establish Army technical universities; Engineer Centre & School of Military Engineering (ECSME) was entrusted with initial setup at Qadirabad.',
  },
  {
    date: '28 Nov 2014',
    title: 'UGC Inspection & Admission Test',
    description:
      'Formal inspection by the UGC team alongside the inaugural admission test conducted by Military Institute of Science & Technology (MIST).',
  },
  {
    date: '08–15 Jan 2015',
    title: 'BAUET Nomenclature & Inception',
    description:
      'The university was officially named Bangladesh Army University of Engineering & Technology (BAUET) on 8 January 2015 and commenced its academic journey on 15 January 2015.',
  },
  {
    date: 'Nov 2015',
    title: 'UGC Syllabus Vetting & Approval',
    description:
      'Academic curricula and syllabi received formal vetting and approval from the University Grants Commission (UGC) of Bangladesh.',
  },
  {
    date: '06 Jan 2016',
    title: 'Permanent Campus at Qadirabad',
    description:
      'Administrative and academic operations transitioned to BAUET’s own permanent campus on the north-western side of Qadirabad Cantonment, Natore.',
  },
];

export const VISION_MISSION_OBJECTIVES = {
  vision:
    'The University aspires to transform into a center of excellence in Science, Engineering and Technology programs by providing innovative, multi-disciplinary courses and extensive research facility to the young generation of the country and beyond.',
  missions: [
    'Provide comprehensive education and conduct research in diverse disciplines of science, engineering, technology, and engineering management.',
    'Produce technologically advanced intellectual leaders and professionals with high moral and ethical values for national and global development.',
    'Conduct collaborative research with national and international communities for continuous academia–industry interaction.',
    'Deliver consultancy, advisory, and testing services to government, non-government, and autonomous bodies for sustainable development.',
  ],
  objectives: [
    'Integrity & Self Discipline',
    'Intellectual Curiosity',
    'Commitment to Excellence',
    'Sense of Accountability',
    'Teamwork & Creativity',
    'Uninterrupted Academic Calendar',
  ],
};

export const RECOGNITION_STANDARDS = [
  {
    title: 'Private Universities Act 2010 & UGC Approval',
    detail:
      'Established under the Private Universities Act 2010 of the Government of Bangladesh. All academic programs, courses, and syllabi are formally approved by the University Grants Commission (UGC).',
  },
  {
    title: 'Institutional Quality Assurance Cell (IQAC)',
    detail:
      'Formed with support from the World Bank’s Higher Education Quality Enhancement Project (HEQEP) and UGC to oversee Outcome-Based Education (OBE) and academic quality.',
  },
  {
    title: 'Inter-University Library & Research Sharing',
    detail:
      'Active e-resource and library sharing collaboration with Military Institute of Science and Technology (MIST), BAUST, and BAUIST, alongside ACM Digital Library and UDL Consortium access.',
  },
];

export const CHANCELLOR_INFO = {
  name: 'Honorable President of the People’s Republic of Bangladesh',
  designation: 'Chancellor, Bangladesh Army University of Engineering & Technology (BAUET)',
  isPlaceholder: true,
  excerpt:
    'Official Chancellor’s message placeholder: The official message and portrait of the Honorable Chancellor are not published on bauet.ac.bd/administration/chancellor/ and will be placed here upon official release.',
  extended:
    'In accordance with the Private Universities Act 2010, the Honorable President of the People’s Republic of Bangladesh serves as the Chancellor of Bangladesh Army University of Engineering & Technology (BAUET), guiding the university’s statutory governance and national academic mission.',
};

export const VC_ABOUT_MESSAGE = {
  name: 'Brig Gen S M Lutfor Rahman',
  designation: '5th Vice Chancellor, BAUET (Serving since 22 July 2025)',
  portrait: '/images/bauet/vc-portrait.jpg',
  excerpt:
    'BAUET’s academic and career opportunities are balanced with a serene residential campus lifestyle that is unique among private universities in Bangladesh—housing sports, cultural, and technical clubs that work together with dedicated teaching and scholarships to transform BAUET into a true “Centre of Excellence.”',
  extended:
    'Within a short span of time since its inception, BAUET has achieved steady institutional progress across eight bachelor’s and two master’s degree programs. We remain committed to fostering curiosity, critical thinking, innovation, and ethical leadership.',
};
