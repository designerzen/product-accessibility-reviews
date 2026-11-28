import { indexRecords, searchRecords, resultPage } from '../lib/research-search';
interface RecordItem {
  id: string; title: string; authors: string; year: number; journal: string;
  doi: string; topics: string[]; status: string; sourceUrl: string; path: string;
}
interface Topic { id: string; label: string; commentary: string; }

export async function initialiseResearchBrowser() {
  const root = document.querySelector<HTMLElement>('[data-research-browser]');
  if (!root) return;
  const form = root.querySelector<HTMLFormElement>('form')!;
  const query = form.querySelector<HTMLInputElement>('[name="q"]')!;
  const topic = form.querySelector<HTMLSelectElement>('[name="topic"]')!;
  const status = form.querySelector<HTMLSelectElement>('[name="status"]')!;
  const sort = form.querySelector<HTMLSelectElement>('[name="sort"]')!;
  const list = root.querySelector<HTMLOListElement>('[data-results]')!;
  const announcement = root.querySelector<HTMLElement>('[data-results-status]')!;
  const previous = root.querySelector<HTMLButtonElement>('[data-previous]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
  const pageLabel = root.querySelector<HTMLElement>('[data-page-label]')!;
  const base = root.dataset.base!;
  const size = 40;
  let page = Number(root.dataset.initialPage || 1);
  try {
    const response = await fetch(root.dataset.source!);
    if (!response.ok) throw new Error('Research catalogue could not be loaded');
    const data: { records: RecordItem[]; topics: Topic[] } = await response.json();
    const indexed = indexRecords(data.records);
    const params = new URLSearchParams(location.search);
    query.value = params.get('q') || '';
    if ([...topic.options].some((option) => option.value === params.get('topic'))) topic.value = params.get('topic')!;
    if ([...status.options].some((option) => option.value === params.get('status'))) status.value = params.get('status')!;
    if ([...sort.options].some((option) => option.value === params.get('sort'))) sort.value = params.get('sort')!;
    page = Math.max(1, Number(params.get('page')) || page);

    function link(text: string, href: string) {
      const element = document.createElement('a');
      element.textContent = text; element.href = href;
      return element;
    }
    function render(updateUrl = false) {
      const results = searchRecords(indexed, { query: query.value, topic: topic.value, status: status.value, sort: sort.value });
      const slice = resultPage(results, page, size);
      const pages = slice.pages;
      page = slice.page;
      const fragment = document.createDocumentFragment();
      for (const record of slice.records) {
        const item = document.createElement('li'); item.className = 'discovery-record';
        const article = document.createElement('article');
        const meta = document.createElement('div'); meta.className = 'record-meta';
        const publication = document.createElement('span'); publication.textContent = `${record.year} · ${record.journal}`;
        const badge = document.createElement('span'); badge.className = 'record-status'; badge.textContent = record.status === 'commentary-source' ? 'Commentary source' : 'Indexed journal record';
        meta.append(publication, badge);
        const heading = document.createElement('h3'); heading.append(link(record.title, `https://doi.org/${record.doi}`));
        const authors = document.createElement('p'); authors.className = 'record-authors'; authors.textContent = record.authors;
        const actions = document.createElement('div'); actions.className = 'record-actions';
        actions.append(link('Read publisher record →', `https://doi.org/${record.doi}`), link('Metadata source', record.sourceUrl), link('Permanent archive link', record.path));
        const related = document.createElement('ul'); related.className = 'record-topics'; related.setAttribute('aria-label', 'Related topics');
        for (const id of record.topics) {
          const topic = data.topics.find((topic) => topic.id === id);
          if (!topic) continue;
          const li = document.createElement('li'); li.append(link(`${topic.label} commentary →`, `${base}#${topic.commentary}`)); related.append(li);
        }
        article.append(meta, heading, authors, actions, related); item.append(article); fragment.append(item);
      }
      list.replaceChildren(fragment);
      if (!results.length) {
        const empty = document.createElement('li'); empty.className = 'search-empty'; empty.textContent = 'No papers match these filters. Try fewer words or choose another topic.'; list.append(empty);
      }
      announcement.textContent = results.length ? `${results.length.toLocaleString('en-GB')} papers found. Showing ${(page - 1) * size + 1}–${Math.min(page * size, results.length)}.` : 'No papers found.';
      pageLabel.textContent = `Page ${page} of ${pages}`;
      previous.disabled = page === 1; next.disabled = page === pages;
      root!.querySelector<HTMLElement>('.live-results')!.hidden = false;
      document.querySelector<HTMLElement>('[data-static-results]')?.setAttribute('hidden', '');
      if (updateUrl) {
        const url = new URL(location.href);
        for (const [key, value] of [['q', query.value.trim()], ['topic', topic.value], ['status', status.value], ['sort', sort.value === 'newest' ? '' : sort.value], ['page', page > 1 ? String(page) : '']]) {
          if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
        }
        url.hash = ''; history.replaceState(null, '', url);
      }
    }
    let debounce: ReturnType<typeof setTimeout>;
    query.addEventListener('input', () => { clearTimeout(debounce); debounce = setTimeout(() => { page = 1; render(true); }, 180); });
    for (const input of [topic, status, sort]) input.addEventListener('change', () => { page = 1; render(true); });
    form.addEventListener('submit', (event) => { event.preventDefault(); clearTimeout(debounce); page = 1; render(true); });
    form.addEventListener('reset', () => { clearTimeout(debounce); setTimeout(() => { page = 1; render(true); }, 0); });
    previous.addEventListener('click', () => { page--; render(true); });
    next.addEventListener('click', () => { page++; render(true); });
    form.hidden = false;
    // Preserve the static target when following a permanent paper anchor.
    if (!location.hash.startsWith('#paper-')) render();
    window.addEventListener('hashchange', () => {
      if (!location.hash.startsWith('#paper-')) return;
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      const staticResults = document.querySelector<HTMLElement>('[data-static-results]');
      if (!target || !staticResults) return;
      staticResults.hidden = false;
      root!.querySelector<HTMLElement>('.live-results')!.hidden = true;
      announcement.textContent = 'Showing the library page containing this paper. Use the search filters to search again.';
      target.scrollIntoView();
    });
  } catch {
    announcement.textContent = 'Search is temporarily unavailable. Use the numbered library pages below to browse the papers.';
    const fallback = document.createElement('a'); fallback.href = `${base}research/page/1/`; fallback.textContent = ' Browse the library →'; announcement.append(fallback);
  }
}
