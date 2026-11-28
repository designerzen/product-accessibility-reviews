import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { indexRecords, searchRecords, resultPage } from '../src/lib/research-search.ts';

const corpus = JSON.parse(await readFile(new URL('../src/data/research-corpus.json', import.meta.url), 'utf8'));
const records = corpus.records;
const indexed = indexRecords(records);
const options = { query: '', topic: '', status: '', sort: 'newest' };

test('real corpus has thousands of unique, linked records', () => {
  assert.ok(records.length >= 2000);
  assert.equal(new Set(records.map((r) => r.doi.toLowerCase())).size, records.length);
  assert.equal(new Set(records.map((r) => r.id)).size, records.length);
  for (const record of records) {
    assert.match(record.doi, /^10\.\d{4,9}\/\S+$/);
    assert.ok(record.title && record.authors && record.journal && record.topics.length);
    assert.ok(record.year >= 1800 && record.year <= 2026);
  }
});
test('all records are reachable exactly once through pagination', () => {
  const pages = Math.ceil(records.length / 40);
  const reachable = Array.from({ length: pages }, (_, index) => resultPage(records, index + 1).records).flat();
  assert.deepEqual(reachable, records);
  assert.equal(resultPage(records, -5).page, 1);
  assert.equal(resultPage(records, Infinity).page, 1);
  assert.equal(resultPage(records, 1.8).page, 1);
  assert.equal(resultPage(records, 999999).page, pages);
});
test('topic and query filters combine, and DOI lookup returns the right record', () => {
  const record = records.find((r) => r.title.toLowerCase().includes('assistive'));
  const found = searchRecords(indexed, { ...options, query: record.doi, topic: record.topics[0] });
  assert.equal(found.length, 1);
  assert.equal(found[0].doi, record.doi);
  const wrongTopic = 'this-topic-does-not-exist';
  assert.equal(searchRecords(indexed, { ...options, query: record.doi, topic: wrongTopic }).length, 0);
});
test('accent-insensitive author search and source status filter work together', () => {
  const sample = [{ title: 'Accessible controls', authors: 'González', journal: 'Journal', year: 2020, doi: '10.1234/test', topics: ['controls'], status: 'commentary-source' }];
  const result = searchRecords(indexRecords(sample), { ...options, query: 'GONZALEZ 2020', status: 'commentary-source' });
  assert.equal(result.length, 1);
  assert.equal(searchRecords(indexRecords(sample), { ...options, query: 'Gonzalez', status: 'indexed' }).length, 0);
});
test('oldest and alphabetical sorting are deterministic; empty results stay on page one', () => {
  const oldest = searchRecords(indexed, { ...options, sort: 'oldest' });
  assert.equal(oldest[0].year, Math.min(...records.map((r) => r.year)));
  const alphabetical = searchRecords(indexed, { ...options, sort: 'title' });
  assert.deepEqual(alphabetical, [...records].sort((a, b) => a.title.localeCompare(b.title)));
  assert.deepEqual(resultPage([], 10), { page: 1, pages: 1, records: [] });
});
