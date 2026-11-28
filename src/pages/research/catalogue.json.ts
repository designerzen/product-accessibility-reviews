import { researchRecords, researchTopics, recordPath } from '../../lib/corpus';
export function GET() {
  return new Response(JSON.stringify({
    topics: researchTopics,
    records: researchRecords.map((record) => ({ ...record, path: recordPath(record) })),
  }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
