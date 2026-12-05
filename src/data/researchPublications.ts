import { FACULTIES } from './bauetData';

export const RESEARCHER_TYPES = ['Students', 'Teachers', 'Joint Research (Student + Teacher)'] as const;
export type ResearcherType = (typeof RESEARCHER_TYPES)[number];

export const PUBLICATION_TYPES = ['Journal Publication', 'Conference Paper', 'Thesis', 'Other'] as const;
export type PublicationType = (typeof PUBLICATION_TYPES)[number];

export const RESEARCH_TOPICS = [
  'Computer Science',
  'Artificial Intelligence',
  'Engineering',
  'Renewable Energy',
  'Environmental Science',
  'Structural Engineering',
  'Other',
] as const;

export interface ResearchPublication {
  id: string;
  title: string;
  abstract: string;
  authors: string[];
  researcherType: ResearcherType;
  department: string;
  topic: (typeof RESEARCH_TOPICS)[number];
  publicationType: PublicationType;
  publicationYear: number;
  keywords: string[];
  journalName?: string;
  conferenceName?: string;
  doi?: string;
  externalUrl?: string;
  pdfUrl?: string;
  thumbnail?: string;
  isIllustrativePlaceholder: true;
}

export const RESEARCH_DEPARTMENTS = [...new Set(FACULTIES.flatMap((faculty) => faculty.departments))];

const placeholderTypes: ResearcherType[] = [
  'Students',
  'Teachers',
  'Joint Research (Student + Teacher)',
];
const placeholderPublicationTypes: PublicationType[] = [
  'Journal Publication',
  'Conference Paper',
  'Thesis',
  'Other',
];
const placeholderAbstract = 'Illustrative development record only. Replace this text with the verified abstract before publishing this research entry.';

// Development-only records keep the library interactions usable until verified publication metadata is supplied.
export const RESEARCH_PUBLICATIONS: ResearchPublication[] = Array.from({ length: 48 }, (_, index) => {
  const number = index + 1;
  const department = RESEARCH_DEPARTMENTS[index % RESEARCH_DEPARTMENTS.length];
  const topic = RESEARCH_TOPICS[index % RESEARCH_TOPICS.length];
  return {
    id: `illustrative-${String(number).padStart(2, '0')}`,
    title: `Illustrative research record ${String(number).padStart(2, '0')}`,
    abstract: placeholderAbstract,
    authors: [`Illustrative author ${String(number).padStart(2, '0')} (placeholder)`],
    researcherType: placeholderTypes[index % placeholderTypes.length],
    department,
    topic,
    publicationType: placeholderPublicationTypes[index % placeholderPublicationTypes.length],
    publicationYear: 2017 + (index % 10),
    keywords: ['illustrative placeholder', topic, department],
    isIllustrativePlaceholder: true,
  };
});
