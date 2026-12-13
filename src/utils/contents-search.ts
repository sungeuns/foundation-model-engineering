import { findSections, readSectionIndex, searchableText, searchPhrases, termPatterns } from './section-search.js';

export function setupContentsSearch(sidebar: HTMLElement, closeDrawer: () => void) {
  const input = sidebar.querySelector<HTMLInputElement>('#chapterSearch')!;
  const status = sidebar.querySelector<HTMLElement>('#searchStatus')!;
  const panel = sidebar.querySelector<HTMLElement>('#sectionResults')!;
  const more = panel.querySelector<HTMLButtonElement>('#showMore')!;
  const pageSize = 10;
  let limit = pageSize;
  const list = panel.querySelector('ul')!;
  const contents = sidebar.querySelector<HTMLElement>('#contentsLinks')!;
  const currentChapter = contents.querySelector<HTMLElement>('a[aria-current="page"]');
  const parts = [...contents.querySelectorAll<HTMLElement>('.chapter-part')];
  const groups = [...sidebar.querySelectorAll<HTMLDetailsElement>('.chapter-group')].map(group => ({
    group, wasOpen: group.open,
    links: [...group.querySelectorAll<HTMLAnchorElement>('li a')].map(link => ({
      link, text: searchableText([link.dataset.search, link.dataset.summary].join(' ')),
    })),
  }));
  const paths = new Set(groups.flatMap(({ links }) => links.map(({ link }) => link.pathname)));
  const catalogPath = sidebar.querySelector<HTMLAnchorElement>('#labsLink')?.pathname;
  const articlePaths: Set<string> = new Set(JSON.parse(input.dataset.articlePaths || '[]'));
  const lang = document.documentElement.lang;
  const ko = lang === 'ko';
  let index: ReturnType<typeof readSectionIndex> | undefined;
  let loading = false;
  let failed = false;
  let lessonCount = 0;
  let filtering = false;
  let previousScroll = 0;

  function renderSections() {
    const query = input.value.trim();
    list.replaceChildren();
    panel.hidden = true;
    status.hidden = !query;
    if (!query) {
      status.textContent = '';
      return;
    }

    const { total, matches } = findSections(index || [], query, limit);
    more.hidden = total <= matches.length;
    if (matches.length) {
      const items = matches.map(match => {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = match.href;
        link.textContent = match.label;
        const chapter = document.createElement('small');
        chapter.textContent = match.chapter;
        link.append(chapter);
        li.append(link);
        return li;
      });
      list.append(...items);
      panel.hidden = false;
    }

    const lessons = ko ? `관련 절 ${lessonCount}개` : `${lessonCount} lesson${lessonCount === 1 ? '' : 's'}`;
    if (loading) status.textContent = ko ? `${lessons} · 소제목과 글 검색 중…` : `${lessons} · Searching sections and articles…`;
    else if (failed) status.textContent = ko ? `${lessons} · 소제목과 글 목록을 불러오지 못했습니다. 다시 시도하려면 검색어를 수정하세요.` : `${lessons} · Sections and articles unavailable. Edit the query to retry.`;
    else if (!lessonCount && !total) status.textContent = ko ? '검색 결과가 없습니다.' : 'No matches.';
    else {
      const sections = ko ? `소제목·글 ${total}개` : `${total} matching ${total === 1 ? 'section or article' : 'sections or articles'}`;
      const capped = total > matches.length ? (ko ? ` (상위 ${matches.length}개 표시)` : ` (showing ${matches.length})`) : '';
      status.textContent = `${lessons} · ${sections}${capped}`;
    }
  }

  async function loadIndex() {
    loading = true;
    failed = false;
    try {
      const response = await fetch(input.dataset.indexUrl!);
      if (!response.ok) throw new Error('Index unavailable');
      index = readSectionIndex(await response.json(), lang, paths, catalogPath, articlePaths);
    } catch {
      failed = true;
    } finally {
      loading = false;
      renderSections(); // The reader may have cleared or changed the query.
    }
  }

  function positionChapterList(query: string) {
    if (query || !currentChapter) {
      contents.scrollTop = 0;
      return;
    }
    const link = currentChapter.getBoundingClientRect();
    const view = contents.getBoundingClientRect();
    contents.scrollTop += link.top - view.top - (contents.clientHeight - link.height) / 2;
  }

  function search() {
    const query = input.value.trim();
    const termSets = termPatterns(searchPhrases(query));
    limit = pageSize;
    if (query && !filtering) {
      previousScroll = contents.scrollTop;
      for (const item of groups) item.wasOpen = item.group.open;
    }
    lessonCount = 0;
    for (const { group, links, wasOpen } of groups) {
      let visible = 0;
      for (const { link, text } of links) {
        const matches = !query || termSets.some(terms => terms.every(term => term.test(text)));
        link.parentElement!.hidden = !matches;
        // Set the preview only on matching lessons, leaving the static
        // navigation and the accessible link name compact when browsing.
        const preview = link.nextElementSibling;
        if (matches && query && !preview) {
          const summary = document.createElement('small');
          summary.textContent = link.dataset.summary || '';
          link.after(summary);
        } else if (!matches || !query) preview?.remove();
        if (matches) visible++;
      }
      group.hidden = !visible;
      if (query) group.open = !!visible;
      else if (filtering) group.open = wasOpen;
      lessonCount += visible;
    }
    for (const part of parts) part.hidden = !part.querySelector('.chapter-group:not([hidden])');
    if (query && !index && !loading) void loadIndex();
    renderSections();
    if (!query && filtering) contents.scrollTop = previousScroll;
    else positionChapterList(query);
    filtering = !!query;
  }

  more.addEventListener('click', () => {
    const firstNew = list.children.length;
    limit += pageSize;
    renderSections();
    list.children[firstNew]?.querySelector('a')?.focus();
  });
  input.addEventListener('input', search);
  sidebar.querySelector<HTMLElement>('#contentsSearch')!.hidden = false;
  positionChapterList(input.value.trim());
  // Some browsers restore the field on Back, including from their page cache.
  window.addEventListener('pageshow', () => { if (input.value.trim()) search(); });

  list.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
        !sidebar.classList.contains('open')) return;
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    if (!link || link.pathname !== location.pathname || link.search !== location.search) return;
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!target) return;
    closeDrawer();
    // Keep native fragment navigation and its history entry, then transfer focus.
    requestAnimationFrame(() => {
      if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    });
  });
}
