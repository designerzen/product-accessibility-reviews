import { importMetadata } from '../../lib/corpus';
export function GET() {
  return new Response(JSON.stringify(importMetadata, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
