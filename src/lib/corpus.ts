import corpus from '../data/research-corpus.json';
import { papers, topicsForPaper } from './research';

export const researchTopics = [
  { id: 'web-accessibility', label: 'Web & mobile accessibility', commentary: 'everyday-access' },
  { id: 'assistive-technology', label: 'Assistive technology', commentary: 'lasting-use' },
  { id: 'inclusive-design', label: 'Inclusive design & co-design', commentary: 'shared-decisions' },
  { id: 'digital-inclusion', label: 'Digital inclusion & support', commentary: 'supported-use' },
  { id: 'communication', label: 'Communication & self-advocacy', commentary: 'multimedia-advocacy' },
  { id: 'music-access', label: 'Music & creative access', commentary: 'inclusive-music' },
  { id: 'cognitive-access', label: 'Cognitive access & readable information', commentary: 'readable-information' },
  { id: 'vision-access', label: 'Blindness & low vision', commentary: 'nonvisual-interaction' },
  { id: 'hearing-access', label: 'Deafness, captions & sign language', commentary: 'hearing-access' },
  { id: 'physical-access', label: 'Motor access & alternative controls', commentary: 'flexible-controls' },
  { id: 'ageing-access', label: 'Ageing & sustained digital use', commentary: 'ageing-access' },
  { id: 'learning-access', label: 'Learning & education', commentary: 'learning-access' },
  { id: 'gaming-access', label: 'Games & virtual environments', commentary: 'gaming-access' },
  { id: 'work-access', label: 'Employment & workplace access', commentary: 'work-access' },
  { id: 'everyday-products', label: 'Everyday products & environments', commentary: 'everyday-products' },
];

export interface ResearchRecord {
  id: string; doi: string; title: string; authors: string; year: number;
  journal: string; topics: string[]; source: string; sourceUrl: string;
  status: string;
}

const curatedDois = new Set(papers.map((paper) => paper.doi.toLowerCase()));
export const researchRecords: ResearchRecord[] = [
  ...papers.map((paper) => ({
    id: paper.id, doi: paper.doi, title: paper.title, authors: paper.authors, year: paper.year,
    journal: paper.publication,
    topics: researchTopics.filter((topic) => topicsForPaper(paper.id).some((commentary) => commentary.id === topic.commentary)).map((topic) => topic.id),
    source: 'Editorial source check', sourceUrl: `https://doi.org/${paper.doi}`, status: 'commentary-source',
  })),
  ...corpus.records.filter((record) => !curatedDois.has(record.doi.toLowerCase())),
].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));

export const importMetadata = {
  importedAt: corpus.importedAt, cutoff: corpus.cutoff, method: corpus.method,
  searches: corpus.searches, failures: corpus.failures,
};
export const PAGE_SIZE = 40;
export const pageCount = Math.ceil(researchRecords.length / PAGE_SIZE);
export const topicCount = (id: string) => researchRecords.filter((record) => record.topics.includes(id)).length;
export const topicLabel = (id: string) => researchTopics.find((topic) => topic.id === id)?.label ?? id;
export const recordPath = (record: ResearchRecord) => record.status === 'commentary-source'
  ? `${import.meta.env.BASE_URL}research/#${record.id}`
  : `${import.meta.env.BASE_URL}research/page/${Math.floor(researchRecords.indexOf(record) / PAGE_SIZE) + 1}/#paper-${record.id}`;
