export interface SearchableRecord {
  title: string; authors: string; journal: string; year: number; doi: string;
  topics: string[]; status: string;
}
export const fold = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase();
export function indexRecords<T extends SearchableRecord>(records: T[]) {
  return records.map((record) => ({ record, text: fold(`${record.title} ${record.authors} ${record.journal} ${record.year} ${record.doi}`) }));
}
export function searchRecords<T extends SearchableRecord>(indexed: { record: T; text: string }[], options: { query: string; topic: string; status: string; sort: string }) {
  const terms = fold(options.query.trim()).split(/\s+/).filter(Boolean);
  const records = indexed.filter(({ record, text }) => terms.every((term) => text.includes(term))
    && (!options.topic || record.topics.includes(options.topic))
    && (!options.status || record.status === options.status)).map(({ record }) => record);
  if (options.sort === 'oldest') records.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
  else if (options.sort === 'title') records.sort((a, b) => a.title.localeCompare(b.title));
  return records;
}
export function resultPage<T>(records: T[], requestedPage: number, size = 40) {
  const pages = Math.max(1, Math.ceil(records.length / size));
  const page = Number.isFinite(requestedPage) ? Math.max(1, Math.min(Math.floor(requestedPage), pages)) : 1;
  return { page, pages, records: records.slice((page - 1) * size, page * size) };
}
