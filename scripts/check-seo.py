#!/usr/bin/env python3
"""Read-only sitemap/SSR audit. No JS, form submissions, analytics writes or API calls."""
import argparse
import concurrent.futures
from html.parser import HTMLParser
import json
import re
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.head = False; self.title = False; self.h1 = False
        self.titles = []; self.h1s = []; self.meta = {}; self.canonicals = []; self.alternates = {}
        self.lang = None; self.schemas = []; self.script = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html': self.lang = a.get('lang')
        if tag == 'head': self.head = True
        if tag == 'title' and self.head: self.title = True; self.titles.append('')
        if tag == 'h1': self.h1 = True; self.h1s.append('')
        if tag == 'meta' and self.head:
            key = a.get('name') or a.get('property')
            if key: self.meta.setdefault(key.lower(), []).append(a.get('content', ''))
        if tag == 'link' and self.head:
            if a.get('rel') == 'canonical': self.canonicals.append(a.get('href', ''))
            if a.get('rel') == 'alternate' and a.get('hreflang'):
                self.alternates[a['hreflang']] = a.get('href', '')
        if tag == 'script' and self.head and a.get('type') == 'application/ld+json': self.script = ''
    def handle_data(self, data):
        if self.title: self.titles[-1] += data
        if self.h1: self.h1s[-1] += data
        if self.script is not None: self.script += data
    def handle_endtag(self, tag):
        if tag == 'title': self.title = False
        if tag == 'h1': self.h1 = False
        if tag == 'script' and self.script is not None:
            self.schemas.append(self.script); self.script = None
        if tag == 'head': self.head = False

def read(url):
    try:
        request = urllib.request.Request(url, headers={'User-Agent': 'SEO-ReadOnly-Audit/1.0'})
        with urllib.request.urlopen(request, timeout=25) as response:
            return response.status, response.read().decode('utf-8', errors='replace'), response.url, response.headers.get_all('X-Robots-Tag', [])
    except urllib.error.HTTPError as error: return error.code, '', url, error.headers.get_all('X-Robots-Tag', [])
    except Exception as error: return 0, str(error), url, []

def search_directive_checks(page, headers):
    """Read Google-applicable controls; absence of controls is not proof of indexing."""
    controls = page.meta.get('robots', []) + page.meta.get('googlebot', [])
    for header in headers:
        # A bot prefix applies to the remainder of this header; numeric values are not prefixes.
        scoped = re.match(r'^\s*([a-z][a-z0-9_-]*)\s*:\s*(.*)$', header, re.I)
        if scoped and scoped.group(1).lower() not in ('max-snippet', 'max-image-preview', 'max-video-preview', 'unavailable_after'):
            if scoped.group(1).lower() != 'googlebot':
                continue
            header = scoped.group(2)
        controls.append(header)
    tokens = [token.strip().lower() for control in controls for token in control.split(',')]
    return {
        'indexable_sitemap_entry': not any(t in ('noindex', 'none') for t in tokens),
        'search_snippet_allowed': not any(t in ('nosnippet', 'none') or re.fullmatch(r'max-snippet\s*:\s*0', t) for t in tokens),
    }

def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--base', required=True, help='Fetch origin, e.g. http://localhost:8080')
    args.add_argument('--canonical-base', required=True, help='Expected public canonical origin')
    args.add_argument('--limit', type=int, default=0, help='0 audits every sitemap URL')
    opt = args.parse_args(); base = opt.base.rstrip('/'); canonical = opt.canonical_base.rstrip('/')
    status, xml, _, _ = read(base + '/sitemap.xml')
    if status != 200: raise SystemExit('Sitemap unavailable: ' + str(status))
    root = ET.fromstring(xml)
    urls = [x.text for x in root.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc') if x.text]
    if not urls: raise SystemExit('Empty sitemap')
    if opt.limit: urls = urls[:opt.limit]
    def audit(url):
        path = urllib.parse.urlsplit(url).path or '/'
        code, html, final, robot_headers = read(base + path); page = Page(); page.feed(html)
        expected = canonical + path
        schemas = []; invalid = 0
        for raw in page.schemas:
            try: schemas.append(json.loads(raw))
            except json.JSONDecodeError: invalid += 1
        tests = {
            'http_200': code == 200,
            'no_redirect': urllib.parse.urlsplit(final).path == path,
            'one_nonempty_title': len(page.titles) == 1 and bool(page.titles[0].strip()),
            'one_description': len(page.meta.get('description', [])) == 1 and bool(page.meta['description'][0].strip()),
            'one_self_canonical': page.canonicals == [expected],
            'self_og_url': page.meta.get('og:url') == [expected],
            'ssr_h1': any(t.strip() for t in page.h1s),
            'html_lang': bool(page.lang),
            **search_directive_checks(page, robot_headers),
            'head_jsonld_valid': invalid == 0,
        }
        is_home = path in ['/', '/en', '/ja', '/zh', '/vi', '/th']
        if is_home:
            websites = [s for s in schemas if isinstance(s, dict) and s.get('@type') == 'WebSite']
            tests['website_identity'] = len(websites) == 1 and websites[0].get('@id') == canonical + '/#website' and websites[0].get('publisher', {}).get('@id') == canonical + '/#organization'
        return {'url': url, 'status': code, 'tests': tests, 'failed': [k for k, v in tests.items() if not v], 'alternates': page.alternates,
            'search_controls': {'robots': page.meta.get('robots', []), 'googlebot': page.meta.get('googlebot', []), 'x_robots_tag': robot_headers}}
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool: pages = list(pool.map(audit, urls))
    by_url = {p['url']: p for p in pages}; reciprocity = []; untested = []
    for p in pages:
        for lang, target in p['alternates'].items():
            if lang == 'x-default': continue
            if target not in by_url: untested.append({'source': p['url'], 'target': target}); continue
            twin = by_url[target]
            if twin['status'] != 200 or not twin['tests']['indexable_sitemap_entry'] or p['url'] not in twin['alternates'].values():
                reciprocity.append({'source': p['url'], 'target': target})
    files = {}
    for path in ['/robots.txt', '/llms.txt', '/llms-full.txt']:
        code, text, _, _ = read(base + path); files[path] = {'status': code, 'nonempty': bool(text.strip())}
    missing_code, _, _, _ = read(base + '/seo-audit-nonexistent-page-97ea6')
    total = sum(len(p['tests']) for p in pages); passed = sum(sum(p['tests'].values()) for p in pages)
    print(json.dumps({'fetch_origin': base, 'canonical_origin': canonical,
        'scope': 'HTTP and server HTML only; not Google indexing, rich-result eligibility, CWV or AI citations',
        'pages_checked': len(pages), 'checks_passed': passed, 'checks_total': total,
        'internal_check_pass_percent': round(100 * passed / total, 2),
        'failed_pages': [p for p in pages if p['failed']], 'hreflang_reciprocity_failures': reciprocity,
        'hreflang_targets_not_checked': untested, 'files': files, 'nonexistent_page_status': missing_code,
        'pages': pages}, ensure_ascii=False, indent=2))

if __name__ == '__main__': main()
