#!/usr/bin/env python3
"""Validate the self-contained GitHub Pages site without external packages."""
from collections import Counter
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.urls = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'): self.ids.append(attrs['id'])
        self.urls.extend(attrs[k] for k in ('href','src') if attrs.get(k))

def main():
    errors = []
    index = (SITE/'index.html').read_text()
    links=Links();links.feed(index)
    ids=set(links.ids)
    if len(ids)!=len(links.ids): errors.append('Duplicate HTML IDs')
    for url in links.urls:
        parsed=urlsplit(url)
        if parsed.scheme or parsed.netloc: continue
        if parsed.path:
            if not (SITE/unquote(parsed.path)).is_file(): errors.append('Missing local asset: '+url)
        elif parsed.fragment and parsed.fragment not in ids: errors.append('Missing anchor: '+url)
    for css in SITE.glob('*.css'):
        for url in re.findall(r'url\([\"\']?([^\"\')]+)',css.read_text()):
            if not urlsplit(url).scheme and not (SITE/unquote(url)).is_file():
                errors.append('Missing CSS asset: '+url)
    data=(SITE/'gallery-data.js').read_text()
    photos=json.loads(data.split('=',1)[1].strip().rstrip(';'))
    if len({p['file'] for p in photos})!=len(photos): errors.append('Duplicate gallery file')
    if len({p['number'] for p in photos})!=len(photos): errors.append('Duplicate gallery number')
    gallery_js=(SITE/'gallery.js').read_text()
    counts=Counter(p['photographer'] for p in photos)
    for photographer in counts:
        if f'data-photographer="{photographer}"' not in index: errors.append('Missing photographer filter: '+photographer)
        if photographer+':' not in gallery_js: errors.append('Missing photo credit: '+photographer)
    for photo in photos:
        for folder in ('photos-2026','photos-2026/thumbs'):
            p=SITE/folder/photo['file']
            if not p.is_file() or p.stat().st_size==0: errors.append('Missing gallery asset: '+str(p.relative_to(SITE)))
    for p in SITE.rglob('*'):
        if p.suffix not in ('.html','.js','.css','.txt','.xml','.svg'): continue
        text=p.read_text()
        if 'chatgpt.site' in text: errors.append('External preparation host in '+p.name)
    if 'https://boucle-du-bois-barrat.github.io/' not in index: errors.append('Missing canonical public URL')
    if 'content="noindex' in index: errors.append('Public candidate blocks indexing')
    if 'APERÇU PRIVÉ' in index or 'accès privé' in index: errors.append('Private preview label in public candidate')
    if not (SITE/'.nojekyll').is_file(): errors.append('Missing .nojekyll')
    if not (SITE/'sitemap.xml').is_file(): errors.append('Missing sitemap')
    if 'Disallow: /' in (SITE/'robots.txt').read_text(): errors.append('Public robots file blocks indexing')
    event=re.search(r'<script type="application/ld\+json">(.*?)</script>',index,re.S)
    if not event or json.loads(event.group(1)).get('startDate')!='2027-06-06T09:00:00+02:00':
        errors.append('Missing or inconsistent 2027 event metadata')
    if errors:
        print('\n'.join(errors),file=sys.stderr)
        return 1
    print(json.dumps({'status':'passed','local_links':len(links.urls),'photos':len(photos),'credits':dict(counts)}, ensure_ascii=False))
    return 0

if __name__=='__main__':
    raise SystemExit(main())
