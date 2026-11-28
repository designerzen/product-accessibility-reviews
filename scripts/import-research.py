"""Rebuild the bibliographic discovery corpus from public Crossref metadata.

No abstracts or full text are republished. Search matches are discovery records,
not evidence that a paper has been read or that peer review has been verified.
Responses are cached in tmp/research-import so an interrupted run can resume.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
import hashlib
import html
import json
from pathlib import Path
import re
import time
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
QUERIES = {
    'web-accessibility': ['web accessibility disability', 'website accessibility evaluation', 'screen reader accessibility', 'WCAG accessibility', 'mobile application accessibility disability'],
    'assistive-technology': ['assistive technology disability', 'assistive technology adoption abandonment', 'assistive devices user experience', 'assistive technology user participation'],
    'inclusive-design': ['inclusive design disability', 'universal design products disability', 'participatory design disability', 'co-design intellectual disabilities'],
    'digital-inclusion': ['digital inclusion disabilities', 'digital divide intellectual disability', 'internet intellectual disabilities', 'technology support learning disabilities'],
    'communication': ['augmentative alternative communication technology', 'communication aids disability', 'multimedia advocacy intellectual disabilities', 'RIX Wiki'],
    'music-access': ['accessible musical instruments', 'music technology disability', 'inclusive music disability', 'adaptive musical instruments'],
    'cognitive-access': ['cognitive accessibility technology', 'easy read intellectual disability', 'dyslexia digital accessibility', 'autism interface design'],
    'vision-access': ['blind low vision assistive technology', 'visual impairment accessible interfaces', 'screen reader usability', 'tactile graphics accessibility'],
    'hearing-access': ['deaf accessibility captions', 'hearing impairment technology accessibility', 'sign language interface accessibility', 'audio description accessibility'],
    'physical-access': ['motor disability computer access', 'eye gaze assistive technology', 'switch access disability', 'accessible touchscreen motor impairments'],
    'ageing-access': ['older adults technology accessibility', 'ageing inclusive design', 'older adults digital inclusion'],
    'learning-access': ['accessible learning technology disability', 'universal design learning disability', 'inclusive education assistive technology'],
    'gaming-access': ['game accessibility disability', 'video games accessibility', 'accessible virtual reality disability'],
    'work-access': ['workplace assistive technology disability', 'digital accessibility employment disability'],
    'everyday-products': ['accessible product design disability', 'accessible packaging disability', 'smart home disability accessibility', 'accessible transport disability technology'],
}
# Title-level relevance is required even when Crossref ranks a record highly.
RELEVANT = re.compile(r'accessib|disabilit|disabled|assistive|inclusive design|universal design|digital inclusion|digital divide|screen.?reader|augmentative|alternative communication|dyslex|\bdeaf\b|blind|visual impair|hearing impair|motor impair|intellectual impair|learning difficult|multimedia advocacy|\brix wiki\b|adaptive musical|older adults.*technolog|technolog.*older adults|autis.*(?:interface|design|technolog)|(?:interface|design|technolog).*autis', re.I)
EXCLUDE = re.compile(r'^(?:correction|erratum|corrigendum|retraction|editorial|book review|review essay|review of|letter to|front matter|back matter|index of|table of contents|preface|acknowledg)', re.I)
IRRELEVANT = re.compile(r'chromatin|genome|genomic|molecular accessib|solvent accessib|substrate accessib|enzyme accessib|pore accessib|surface accessib|receptor accessib|binding.?site|protein accessib|DNA accessib|antibody accessib', re.I)
TOPIC_MATCH = {
    'web-accessibility': r'web|internet|WCAG|screen.?reader|mobile|digital|\bapp\b|application',
    'assistive-technology': r'assistive|assistive device|rehabilitation technolog',
    'inclusive-design': r'design|participatory research|inclusive research|co.?creat|co.?research',
    'digital-inclusion': r'digital|internet|technolog|online|computer',
    'communication': r'communicat|augmentative|advocacy|\bwiki\b|speech|multimedia',
    'music-access': r'music|musician|instrument',
    'cognitive-access': r'cognitiv|dyslex|autis|easy.?read|intellectual|learning disabil|learning difficult',
    'vision-access': r'blind|visual impair|vision|screen.?read|tactile|braille',
    'hearing-access': r'deaf|hearing|caption|sign language|audio description',
    'physical-access': r'motor|physical disabil|gaze|switch|touchscreen|eye.?track|cerebral palsy|tetraplegi|quadriplegi',
    'ageing-access': r'older|elder|ageing|aging|geront',
    'learning-access': r'learn|education|school|student|teach',
    'gaming-access': r'gam|virtual reality|augmented reality|\bVR\b',
    'work-access': r'workplace|employment|workforce|vocational|occupation|\bwork\b',
    'everyday-products': r'product|packag|smart home|transport|mobility|public space|built environment',
}
PRODUCT_CONTEXT = re.compile(r'accessib|assistive|technolog|digital|internet|online|computer|design|interface|device|screen|tactile|braille|caption|sign language|augmentative|alternative communication|multimedia|\bwiki\b|inclusive|inclusion|universal|usability|user experience|human.computer', re.I)

def clean(value):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', str(value or '')))).strip()

def fetch(topic, query, rows, cutoff):
    params = {'query.title': query, 'filter': f'type:journal-article,until-pub-date:{cutoff}', 'rows': rows,
              'select': 'DOI,title,author,published,container-title,volume,issue,page,publisher,type,is-referenced-by-count,relation,update-to'}
    url = 'https://api.crossref.org/works?' + urlencode(params)
    cache = ROOT / 'tmp' / 'research-import' / (hashlib.sha256(url.encode()).hexdigest() + '.json')
    cache.parent.mkdir(parents=True, exist_ok=True)
    if cache.exists():
        data = json.loads(cache.read_text(encoding='utf-8'))
    else:
        for attempt in range(4):
            try:
                request = Request(url, headers={'User-Agent': 'ProductAccessResearchArchive/1.0 (bibliographic research; static-site import)', 'Accept': 'application/json'})
                with urlopen(request, timeout=45) as response:
                    data = json.load(response)
                cache.write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
                break
            except Exception:
                if attempt == 3:
                    raise
                time.sleep(2 ** attempt)
    return topic, query, url, data['message']['items']

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--rows', type=int, default=200)
    parser.add_argument('--cutoff', default=datetime.now(timezone.utc).date().isoformat())
    args = parser.parse_args()
    records, searches, failures = {}, [], []
    jobs = [(topic, query) for topic, queries in QUERIES.items() for query in queries]
    with ThreadPoolExecutor(max_workers=2) as pool:
        pending = {pool.submit(fetch, topic, query, args.rows, args.cutoff): (topic, query) for topic, query in jobs}
        for future in as_completed(pending):
            topic, query = pending[future]
            try:
                topic, query, url, items = future.result()
            except Exception as error:
                failures.append({'topic': topic, 'query': query, 'error': str(error)})
                print(f'FAILED {query}: {error}', flush=True)
                continue
            accepted = 0
            for item in items:
                title = clean((item.get('title') or [''])[0])
                journal = clean((item.get('container-title') or [''])[0])
                doi = item.get('DOI', '').lower().strip()
                date = item.get('published', {}).get('date-parts', [[]])[0]
                authors = [clean(' '.join([a.get('given', ''), a.get('family', '')])) for a in item.get('author', [])]
                if (not doi or not re.match(r'^10\.\d{4,9}/\S+$', doi) or len(title.split()) < 4 or not journal or not date
                    or not any(authors) or not RELEVANT.search(title) or not re.search(TOPIC_MATCH[topic], title, re.I)
                    or not PRODUCT_CONTEXT.search(title)
                    or EXCLUDE.search(title) or IRRELEVANT.search(title)
                    or item.get('update-to') or 'retraction' in json.dumps(item.get('relation', {})).lower()):
                    continue
                if topic == 'everyday-products' and not re.search(r'disabil|disabled|impair|blind|deaf|assistive|inclusive|universal design', title, re.I):
                    continue
                accepted += 1
                if doi not in records:
                    records[doi] = {
                        'id': hashlib.sha256(doi.encode()).hexdigest()[:16], 'doi': doi, 'title': title,
                        'authors': ', '.join(a for a in authors[:8] if a) + (' et al.' if len(authors) > 8 else ''),
                        'year': date[0], 'journal': journal, 'volume': clean(item.get('volume')),
                        'issue': clean(item.get('issue')), 'pages': clean(item.get('page')),
                        'publisher': clean(item.get('publisher')), 'citations': item.get('is-referenced-by-count', 0),
                        'topics': [], 'source': 'Crossref', 'sourceUrl': 'https://api.crossref.org/works/' + doi,
                        'status': 'indexed',
                    }
                if topic not in records[doi]['topics']:
                    records[doi]['topics'].append(topic)
            searches.append({'topic': topic, 'query': query, 'url': url, 'returned': len(items), 'accepted': accepted})
            print(f'{len(searches)}/{len(jobs)} {topic}: {accepted}/{len(items)} relevant; {len(records)} unique', flush=True)
    if len(records) < 2000:
        raise SystemExit(f'Only {len(records)} records passed filters; existing corpus left intact. Increase --rows or refine searches.')
    output = {'importedAt': datetime.now(timezone.utc).isoformat(), 'cutoff': args.cutoff,
              'source': 'Crossref public REST API', 'recordCount': len(records),
              'method': 'Relevance-ranked title searches; journal-article records with DOI, journal, date, author and title-level access/inclusion relevance; DOI deduplication. Indexing does not verify peer review or study quality.',
              'searches': sorted(searches, key=lambda s: (s['topic'], s['query'])), 'failures': failures,
              'records': sorted(records.values(), key=lambda r: (-r['year'], r['title']))}
    dest = ROOT / 'src' / 'data' / 'research-corpus.json'
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(output, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'Wrote {len(records)} records to {dest}; {len(failures)} failed searches.', flush=True)

if __name__ == '__main__':
    main()
