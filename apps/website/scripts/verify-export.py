"""Validate the deployable HTML contract, including no-JavaScript navigation."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import json

root = Path(__file__).resolve().parents[1] / 'out'
class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(); self.links=[]; self.ids=set(); self.images=[]; self.h1=0; self.forms=0; self.schemas=[]; self.schema=False
        self.feed(html)
    def handle_starttag(self, tag, attrs):
        data=dict(attrs)
        if data.get('id'): self.ids.add(data['id'])
        if tag=='a': self.links.append(data.get('href',''))
        if tag=='img': self.images.append(data)
        if tag=='h1': self.h1+=1
        if tag=='form': self.forms+=1
        if tag=='script' and data.get('type')=='application/ld+json': self.schema=True
    def handle_endtag(self,tag):
        if tag=='script':self.schema=False
    def handle_data(self,data):
        if self.schema:self.schemas.append(json.loads(data))

home=Page((root/'index.html').read_text())
media=Page((root/'ai-media/index.html').read_text())
expected={'https://secretsbyb.com','https://softrshop.com','https://utroligsalven.no/','https://www.norskuniform.no','https://www.indigoslo.no/','https://my1ofnorway.no/','https://www.medikomp.no/'}
assert expected.issubset(home.links), 'Missing store destinations in rendered HTML'
for page in (home,media):
    assert page.h1==1, 'Exactly one main heading per page'
    assert not page.forms, 'Do not ship a nonfunctional enquiry form'
    assert 'https://calendly.com/fathom040/30min' in page.links, 'Preserve working booking destination'
    for link in page.links:
        assert link and link!='#', 'Empty navigation target'
        parsed=urlparse(link)
        if parsed.scheme:assert parsed.scheme=='https', 'Unexpected external protocol'
        else:
            target=home if parsed.path in ('','/') else media if parsed.path=='/ai-media/' else None
            assert target is not None, f'Unknown internal route: {link}'
            if parsed.fragment:assert parsed.fragment in target.ids, f'Broken anchor: {link}'
    for image in page.images:
        assert 'alt' in image and image.get('width') and image.get('height'), 'Image missing alternative text or dimensions'
        assert image['alt'], 'Editorial images need descriptive alternative text'
        assert (root/image['src'].lstrip('/')).is_file(), f'Missing image: {image["src"]}'
hero=next(i for i in home.images if 'hero-store-terminal-v2-' in i['src'])
assert hero.get('fetchpriority')=='high' and hero.get('loading')=='eager', 'Prioritize the homepage hero artwork'
assert all(i.get('loading')=='lazy' for i in home.images if i is not hero), 'Lazy-load remaining imagery'
assert home.schemas[0]['address']['addressLocality']=='Bangalore'
artworks=json.loads((root.parent/'lib/artwork-dimensions.json').read_text())
assert len(artworks)==13, 'Deliver the full set of 13 replacement artworks'
for name in artworks:
    assert any(f'studio-{name}-' in i['src'] for i in home.images), f'Artwork not integrated: {name}'
assert not any('monet-' in i['src'] for page in (home,media) for i in page.images), 'Do not restore rejected imagery'
assert any('studio-geo-discovery-' in i['src'] for i in media.images), 'Apply the art direction to the secondary page'
for name in ['secrets-by-b','softr','hero-store-terminal-v2'] + [f'studio-{name}' for name in artworks]:
    for size in (480,960,1600):assert (root/f'images/{name}-{size}.webp').is_file()

def luminance(hex_value):
    values=[int(hex_value[i:i+2],16)/255 for i in (0,2,4)]
    values=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in values]
    return sum(v*w for v,w in zip(values,(.2126,.7152,.0722)))
for foreground,background in [('60635d','f7f5f0'),('60634c','f7f5f0'),('60635d','eceee5'),('f7f5f0','354535'),('1b1c19','f7f5f0')]:
    a,b=sorted([luminance(foreground),luminance(background)])
    ratio=(b+.05)/(a+.05)
    assert ratio>=4.5, f'Contrast fails: {ratio}'
    print(f'Contrast #{foreground}/#{background}: {ratio:.2f}:1')
print('PASS: approved homepage hero, 13 integrated sculptural artworks, 7 stores, booking on both pages, internal anchors, semantics, image loading/assets, organization metadata, and text contrast.')
