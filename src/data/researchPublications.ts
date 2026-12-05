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
  authorImage?: string;
  isIllustrativePlaceholder: true;
}

export const RESEARCH_DEPARTMENTS = [...new Set(FACULTIES.flatMap((faculty) => faculty.departments))];

const placeholderTypes: ResearcherType[] = [
  'Students',
  'Teachers',
  'Joint Research (Student + Teacher)',
];
const demoAuthors = [
  { name: 'Amina Rahman (Demo)', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=96&h=96&q=80' },
  { name: 'Sabbir Hasan (Demo)', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&h=96&q=80' },
  { name: 'Nabila Chowdhury (Demo)', image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=96&h=96&q=80' },
  { name: 'Imran Hossain (Demo)', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=96&h=96&q=80' },
];
const placeholderPublicationTypes: PublicationType[] = [
  'Journal Publication',
  'Conference Paper',
  'Thesis',
  'Other',
];
const placeholderAbstract = 'Illustrative development record only. Replace this text with the verified abstract before publishing this research entry.';
const topicImages: Record<(typeof RESEARCH_TOPICS)[number], string> = {
  'Computer Science': 'https://images.unsplash.com/photo-1569693799105-4eb645d89aea?auto=format&fit=crop&w=1000&q=82',
  'Artificial Intelligence': 'https://images.unsplash.com/photo-1716436329478-9c954c6bd611?auto=format&fit=crop&w=1000&q=82',
  Engineering: 'https://images.unsplash.com/photo-1581093577421-f561a654a353?auto=format&fit=crop&w=1000&q=82',
  'Renewable Energy': 'https://images.unsplash.com/photo-1768839722298-0491a671634d?auto=format&fit=crop&w=1000&q=82',
  'Environmental Science': 'https://images.unsplash.com/photo-1759681770982-313332e7f42c?auto=format&fit=crop&w=1000&q=82',
  'Structural Engineering': 'https://images.unsplash.com/photo-1781255575629-9044eb9b73f9?auto=format&fit=crop&w=1000&q=82',
  Other: 'https://images.unsplash.com/photo-1581093577421-f561a654a353?auto=format&fit=crop&w=1000&q=82',
};

// Development-only records keep the library interactions usable until verified publication metadata is supplied.
export const RESEARCH_PUBLICATIONS: ResearchPublication[] = Array.from({ length: 48 }, (_, index) => {
  const number = index + 1;
  const department = RESEARCH_DEPARTMENTS[index % RESEARCH_DEPARTMENTS.length];
  const topic = RESEARCH_TOPICS[index % RESEARCH_TOPICS.length];
  const author = demoAuthors[index % demoAuthors.length];
  return {
    id: `illustrative-${String(number).padStart(2, '0')}`,
    title: `Illustrative research record ${String(number).padStart(2, '0')}`,
    abstract: placeholderAbstract,
    authors: [author.name],
    researcherType: placeholderTypes[index % placeholderTypes.length],
    department,
    topic,
    publicationType: placeholderPublicationTypes[index % placeholderPublicationTypes.length],
    publicationYear: 2017 + (index % 10),
    thumbnail: topicImages[topic],
    authorImage: author.image,
    keywords: ['illustrative placeholder', topic, department],
    isIllustrativePlaceholder: true,
  };
});
