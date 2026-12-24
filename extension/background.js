// Opens the MeMo Note website with the current page filled in.
// The website reads ?title=, ?text= and ?url= (the same address its phone share menu uses).
const SITE = 'https://theoisreallycool.github.io/Memo-note-App/';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({id: 'page', title: 'Save this page to MeMo Note', contexts: ['page', 'image', 'video']});
  chrome.contextMenus.create({id: 'selection', title: 'Save this text to MeMo Note', contexts: ['selection']});
  chrome.contextMenus.create({id: 'link', title: 'Save this link to MeMo Note', contexts: ['link'], targetUrlPatterns: ['http://*/*', 'https://*/*']});
});

chrome.action.onClicked.addListener(tab => save(tab));
chrome.contextMenus.onClicked.addListener((info, tab) => save(tab, info.menuItemId === 'link' ? info.linkUrl : ''));

async function save(tab, link = '') {
  let post = null;
  if (link || /^https?:/.test(tab.url || '')) {
    try {
      const [answer] = await chrome.scripting.executeScript({target: {tabId: tab.id}, func: readPage, args: [link]});
      post = answer?.result;
    } catch {
      // Chrome blocks reading some pages, such as its own store and PDFs. The title and link still work.
    }
    post ||= link ? {url: link} : {title: tab.title, url: tab.url};
  }
  chrome.tabs.create({url: post ? shareAddress(post) : SITE, index: tab.index + 1, windowId: tab.windowId});
}

function shareAddress({title = '', text = '', url = ''}) {
  const address = new URL(SITE);
  // Array.from keeps emoji whole when cutting
  const cut = (s, max) => Array.from(s).slice(0, max).join('').trim();
  if (title) address.searchParams.set('title', cut(title, 100));
  if (text) address.searchParams.set('text', cut(text, 1400));
  if (url) address.searchParams.set('url', url);
  // Emoji and non-Latin letters take up more room in an address, and very long addresses get refused
  for (let max = 1200; address.href.length > 6000 && max > 0; max -= 200) {
    address.searchParams.set('text', cut(text, max));
  }
  return address.href;
}

// Runs inside the page, so everything it needs must be in here.
async function readPage(link) {
  const SOCIAL = /(^|\.)(instagram|tiktok|youtube|facebook|threads|x|twitter|pinterest)\.(com|net)$/;
  const POST = /\/(?:p|reels?|status|video|shorts|post|pin)\/([\w-]+)/;
  const tidy = s => (s || '').replace(/[^\S\n]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  const parse = href => { try { return new URL(href, location.href); } catch { return null; } };

  // Two addresses with the same key are the same post
  const key = u => u && (u.searchParams.get('v') || POST.exec(u.pathname)?.[1] || u.pathname.replace(/\/$/, ''));
  const visible = el => {
    const r = el.getBoundingClientRect();
    return Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) * (r.width > 0);
  };
  function cleanLink(u) {
    const c = new URL(u);
    if (SOCIAL.test(c.hostname) && POST.test(c.pathname)) c.search = '';
    for (const k of [...c.searchParams.keys()]) {
      if (/^(utm_.*|igsh|igshid|fbclid|gclid|si|g_ep)$/.test(k)) c.searchParams.delete(k);
    }
    if (!/^#(\/|!)/.test(c.hash)) c.hash = '';
    return c.href;
  }
  function tagsOf(doc) {
    const get = (...names) => {
      for (const n of names) {
        const v = tidy(doc.querySelector(`meta[property="${n}"],meta[name="${n}"]`)?.content);
        if (v) return v;
      }
      return '';
    };
    return {
      title: get('og:title', 'twitter:title'),
      text: get('og:description', 'twitter:description', 'description'),
      url: get('og:url') || doc.querySelector('link[rel=canonical]')?.href || ''
    };
  }

  const social = SOCIAL.test(location.hostname);
  let target = parse(link) || new URL(location.href), scope = document;

  // In a feed the address is not the post's, so use the post that fills most of the screen
  if (!link && social && !POST.test(target.pathname) && !target.searchParams.get('v')) {
    const posts = [...document.querySelectorAll('article')]
      .map(el => ({el, link: [...el.querySelectorAll('a[href]')].find(a => a.origin === location.origin && POST.test(a.pathname))}))
      .filter(p => p.link && visible(p.el))
      .sort((a, b) => visible(b.el) - visible(a.el));
    if (posts[0]) {
      scope = posts[0].el;
      const u = new URL(posts[0].link.href);
      target = new URL(u.pathname.slice(0, POST.exec(u.pathname).index) + POST.exec(u.pathname)[0] + '/', u);
    }
  }

  const here = key(target) === key(new URL(location.href)) && target.origin === location.origin;
  let tags = here ? tagsOf(document) : {title: '', text: '', url: ''};
  // Social sites swap posts without reloading, which leaves the first post's details behind.
  // Ask for this post's own page instead.
  if (social && target.origin === location.origin && (!here || key(parse(tags.url)) !== key(target))) {
    tags = {title: '', text: '', url: ''};
    try {
      const res = await fetch(target.href, {signal: AbortSignal.timeout(4000)});
      const fresh = tagsOf(new DOMParser().parseFromString(await res.text(), 'text/html'));
      if (fresh.url && key(parse(fresh.url)) === key(target)) tags = fresh;
    } catch {}
  }

  let {title, text} = tags;
  // Instagram wraps the caption: '12 likes, 3 comments - name on December 1, 2026: "caption"'
  const quoted = s => /^[^"“]*:\s*["“]([\s\S]+?)["”]?\.?\s*$/.exec(s)?.[1];
  if (/(^|\.)instagram\.com$/.test(target.hostname)) {
    const caption = quoted(text) || quoted(title);
    if (caption) { text = tidy(caption); title = ''; }
  }
  // No details on offer: read the caption that is on screen
  if (!text && social && !link) {
    const spots = '[data-testid="tweetText"],[data-e2e*="video-desc"],[data-e2e*="browse-video-desc"],h1,span[dir="auto"]';
    text = [...scope.querySelectorAll(spots)].filter(visible).map(el => tidy(el.innerText)).find(t => t.length >= 25) || '';
  }

  const picked = link ? '' : tidy(getSelection()?.toString());
  if (picked) text = picked;

  if (!title && link && !(social && text)) {
    title = tidy([...document.links].find(a => a.href === link && tidy(a.innerText))?.innerText).split('\n')[0];
  }
  if (!title && social && text && !picked) title = text.split('\n').find(line => /[\p{L}\p{N}]/u.test(line)) || '';
  if (!title && here) title = tidy(document.title);
  // "(3) Best tacos - YouTube" becomes "Best tacos"
  title = title.replace(/^\(\d+\+?\)\s*/, '').replace(/\s+[-|•·–]\s+(YouTube|TikTok|Instagram|Facebook|Pinterest|Google Maps|Threads)$/i, '');
  return {title, text, url: cleanLink(target)};
}
